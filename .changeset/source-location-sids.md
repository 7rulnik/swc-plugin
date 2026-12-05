---
"@effector/swc-plugin": minor
---

Add the opt-in `sidStrategy: "sourceLocation"` strategy. Store and factory SIDs,
including debug SIDs, no longer depend on variable names changed by earlier
compiler transforms, such as React Compiler's different client and SSR output.
The default `legacy` strategy preserves existing IDs.
