import { createStore } from "effector";
// --- Spread ---
// --- arg (treat as no spread) ---
const $spreadFirstArg = createStore(...[
    0
], {
    sid: "4r653myn"
});
// --- two args (treat as no spread) ---
const $spreadFirstArgs = createStore(...[
    0,
    {
        name: "name"
    }
], {
    sid: "cqaks7cu"
});
// --- second arg (skip) ---
const $spreadSecondArg = createStore(0, {
    sid: "7gc4x89t"
});
// --- second two args (skip) ---
const $spreadSecondArgs = createStore(0, {
    sid: "5r3oy5pq"
});
