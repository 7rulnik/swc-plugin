# WASM host compatibility

These tests execute the rebuilt WASM plugin inside actual npm compiler hosts.
They complement `cargo test`, which invokes the Rust visitor directly and cannot
catch a host/plugin serialization mismatch.

```sh
# From the repository root:
cargo test --locked
cargo build-plugin --release --locked
npm ci --prefix tests/host_compatibility --ignore-scripts --no-audit --no-fund
npm test --prefix tests/host_compatibility
```

The default plugin path is
`target/wasm32-wasip1/release/effector_swc_plugin.wasm`. Set
`EFFECTOR_SWC_WASM=/absolute/path/to/plugin.wasm` to test another artifact.
The root `effector_swc_plugin.wasm` is deliberately not used: it can be an older
build with a different SWC plugin ABI.

Pinned hosts:

- `@swc/core` 1.16.30, the latest supported host.
- `@swc/core` 1.16.0 (`minimum-swc`), the oldest supported host.
- Rspack 2.2.6.

The tests also load `@swc/plugin-loadable-components` 13.0.0 to check the
shared transformation chain.

Coverage:

- TSX and dynamic imports with both WASM plugins, on both SWC hosts.
- Legacy stable IDs compared against the published Effector 1.0.0 plugin running
  on SWC 1.15.30, including distinct IDs for custom factory instances.
- Server state serialization and hydration into separately transformed client
  units with different development metadata options.
- Effector HMR disposal for ESM hosts.
- React Compiler (`jsc.transform.reactCompiler`), see
  [#39](https://github.com/effector/swc-plugin/issues/39):
  - On SWC 1.16.30, rewritten calls keep their original positions and get the
    same IDs as without the compiler.
  - On SWC 1.16.0, which drops those positions, the plugin reports a
    compilation error instead of panicking.
- A real Rspack build whose emitted bundle is loaded and inspected.

When bumping `@swc/core` here, regenerate `package-lock.json` with `npm install`.
