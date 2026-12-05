# @effector/swc-plugin

An official SWC plugin for SSR and improved debugging in SWC-powered projects like [Next.js](https://nextjs.org) or Vite with the [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react-swc).

### 📚 Read detailed documentation on [effector.dev](https://effector.dev/api/effector/swc-plugin/)

- [Installation](https://effector.dev/api/effector/swc-plugin/#installation)
- [Configuration reference](https://effector.dev/api/effector/swc-plugin/#configuration)
- [Contributing guide](https://github.com/effector/swc-plugin/blob/master/CONTRIBUTING.md)

### Stable IDs after compiler transformations

The default `sidStrategy: "legacy"` hashes the inferred variable name together
with the filename and source location. Existing generated IDs stay unchanged.

Use `sidStrategy: "sourceLocation"` when an earlier transform can rename variables.
For example, React Compiler binds a unit to a temporary such as `t0` in its
client output but keeps the original name in its SSR output, so legacy SIDs
differ between server and browser builds:

```json
{
  "jsc": {
    "experimental": {
      "plugins": [["@effector/swc-plugin", { "sidStrategy": "sourceLocation" }]]
    }
  }
}
```

This strategy hashes the filename, original line, and column. Variable names
remain available as metadata, but do not affect ordinary or debug SIDs. It applies
to Effector calls and configured custom factories.

Earlier transforms must preserve original call positions. For React Compiler
(`jsc.transform.reactCompiler`), use `@swc/core` 1.16.30 or newer.

Opting in changes generated IDs. Configure the same strategy for server and
browser builds, and account for any persisted state keyed by the previous IDs.

### 📝 History

This project was previously known as the community plugin [`effector-swc-plugin`](https://www.npmjs.com/package/effector-swc-plugin/). It has now been officially adopted as the primary version by the Effector team.

The [previous version](https://github.com/effector/swc-plugin-legacy/), which had stability issues, has been replaced by this improved and reliable release.
