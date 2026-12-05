import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import Module, { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const require = createRequire(import.meta.url);
const root = path.dirname(fileURLToPath(import.meta.url));
const swc = require('@swc/core');
const minimumSwc = require('minimum-swc');
const legacySwc = require('legacy-swc');
const { rspack } = require('@rspack/core');
const { allSettled, fork, serialize } = require('effector');
const wasm = path.resolve(
  process.env.EFFECTOR_SWC_WASM ??
    path.join(
      root,
      '../../target/wasm32-wasip1/release/effector_swc_plugin.wasm',
    ),
);
const hosts = [
  [`SWC ${require('@swc/core/package.json').version}`, swc],
  [`SWC ${require('minimum-swc/package.json').version}`, minimumSwc],
];

function options(plugin = wasm, extra = {}) {
  return {
    swcrc: false,
    configFile: false,
    jsc: {
      parser: { syntax: 'typescript', tsx: true },
      target: 'es2022',
      transform: { react: { runtime: 'automatic' } },
      experimental: {
        plugins: [[plugin, { factories: ['./fixtures/factory.js'], ...extra }]],
      },
    },
  };
}

function evaluate(code, filename, dependencies = {}) {
  const module = new Module(filename);
  module.filename = filename;
  module.require = (name) =>
    Object.hasOwn(dependencies, name) ? dependencies[name] : require(name);
  module._compile(code, filename);
  return module.exports;
}

async function loadModel(host, plugin, extra = {}) {
  const compile = async (name) => {
    const filename = path.join(root, 'fixtures', name);
    const { code } = await host.transformFile(filename, {
      ...options(plugin, extra),
      module: { type: 'commonjs' },
    });
    return { code, filename };
  };
  const factory = await compile('factory.js');
  const model = await compile('model.js');
  return evaluate(model.code, model.filename, {
    './factory.js': evaluate(factory.code, factory.filename),
  });
}

function sids(model) {
  return Object.fromEntries(
    Object.entries(model).map(([name, unit]) => {
      assert.equal(typeof unit.sid, 'string', `${name} must have a SID`);
      assert.notEqual(unit.sid, '', `${name} must have a nonempty SID`);
      return [name, unit.sid];
    }),
  );
}

function units(code) {
  return [
    ...code.matchAll(/sid:\s*"([^"]+)"[^]*?line:\s*(\d+),\s*column:\s*(\d+)/g),
  ].map(([, sid, line, column]) => ({
    sid,
    line: Number(line),
    column: Number(column),
  }));
}

async function checkHydration(host, extra = {}) {
  const server = await loadModel(host, wasm, {
    ...extra,
    addNames: true,
    addLoc: true,
  });
  const client = await loadModel(host, wasm, {
    ...extra,
    addNames: false,
    addLoc: false,
  });
  assert.deepEqual(sids(server), sids(client));
  assert.equal(new Set(Object.values(sids(server))).size, 4);
  const serverScope = fork();
  await allSettled(server.increment, { scope: serverScope });
  const values = serialize(serverScope);
  assert.equal(values[server.$count.sid], 1);
  const clientScope = fork({ values });
  assert.equal(clientScope.getState(client.$count), 1);
  assert.equal(clientScope.getState(client.$first), 1);
  assert.equal(clientScope.getState(client.$second), 2);
}

for (const [name, host] of hosts) {
  test(`${name} runs the rebuilt Effector and loadable plugins on TSX`, async () => {
    const config = options();
    config.jsc.experimental.plugins.unshift([
      require.resolve('@swc/plugin-loadable-components'),
      {},
    ]);
    const { code } = await host.transformFile(
      path.join(root, 'fixtures/entry.tsx'),
      config,
    );
    assert.match(code, /sid\s*:/);
    assert.match(code, /requireAsync/);
  });

  test(`${name} preserves the published plugin legacy SIDs, including factories`, async () => {
    const baseline = await loadModel(
      legacySwc,
      require.resolve('published-plugin'),
    );
    const rebuilt = await loadModel(host, wasm);
    assert.deepEqual(sids(rebuilt), sids(baseline));
    assert.equal(new Set(Object.values(sids(rebuilt))).size, 4);
  });

  test(`${name}: server state hydrates into separately transformed client units`, () =>
    checkHydration(host));

  test(`${name} emits Effector HMR cleanup with the rebuilt plugin`, async () => {
    const { code } = await host.transformFile(
      path.join(root, 'fixtures/model.js'),
      options(wasm, { hmr: 'es' }),
    );
    assert.match(code, /import\.meta\.hot/);
    assert.match(code, /import\.meta\.webpackHot/);
    assert.match(code, /\.dispose\(/);
    assert.match(code, /clearNode/);
    assert.match(code, /withFactory/);
  });
}

async function compileWithReactCompiler(host, fixture, reactCompiler, extra) {
  const config = options(wasm, { addLoc: true, ...extra });
  if (reactCompiler) config.jsc.transform.reactCompiler = reactCompiler;
  const { code } = await host.transformFile(
    path.join(root, 'fixtures', fixture),
    config,
  );
  return code;
}

test(`${hosts[0][0]} React Compiler keeps original call positions and SIDs`, async () => {
  // Issue #39: React Compiler before SWC 1.16.30 emits calls without source
  // positions, so the plugin cannot generate SIDs for them.
  const plain = await compileWithReactCompiler(swc, 'react-compiler.tsx');
  const compiled = await compileWithReactCompiler(swc, 'react-compiler.tsx', {
    target: '18',
  });
  assert.match(compiled, /react-compiler-runtime/);
  assert.deepEqual(
    units(plain).map(({ line, column }) => [line, column]),
    [
      [4, 17],
      [9, 17],
    ],
  );
  assert.deepEqual(units(compiled), units(plain));
});

test(`${hosts[1][0]} React Compiler reports missing positions instead of panicking`, async () => {
  await assert.rejects(
    compileWithReactCompiler(minimumSwc, 'react-compiler.tsx', {
      target: '18',
    }),
    /no source code position information/,
  );
});

test('Rspack 2.2.6 builds TSX and dynamic imports with both plugins', async () => {
  const output = await mkdtemp(path.join(tmpdir(), 'effector-rspack-compat-'));
  const config = options();
  config.jsc.experimental.plugins.unshift([
    require.resolve('@swc/plugin-loadable-components'),
    {},
  ]);
  const compiler = rspack({
    context: root,
    mode: 'production',
    target: 'node22',
    entry: path.join(root, 'fixtures/entry.tsx'),
    output: {
      path: output,
      filename: 'entry.cjs',
      library: { type: 'commonjs2' },
    },
    resolve: { extensions: ['.tsx', '.ts', '.js'] },
    externals: [
      ({ request }, callback) => {
        if (
          /^(?:@loadable\/component|effector|react(?:\/.*)?)$/.test(request)
        ) {
          callback(null, `commonjs ${request}`);
        } else {
          callback();
        }
      },
    ],
    module: {
      rules: [
        { test: /\.[jt]sx?$/, loader: 'builtin:swc-loader', options: config },
      ],
    },
    optimization: { minimize: false },
  });
  try {
    const stats = await new Promise((resolve, reject) => {
      compiler.run((error, stats) => (error ? reject(error) : resolve(stats)));
    });
    assert(!stats.hasErrors(), stats.toString({ all: false, errors: true }));
    const filename = path.join(output, 'entry.cjs');
    const bundle = await readFile(filename, 'utf8');
    const exports = evaluate(bundle, filename);
    assert.equal(exports.$value.getState(), 'compatible');
    assert.equal(typeof exports.$value.sid, 'string');
    assert.equal(typeof exports.App, 'function');
  } finally {
    await new Promise((resolve, reject) =>
      compiler.close((error) => (error ? reject(error) : resolve())),
    );
    await rm(output, { recursive: true, force: true });
  }
});
