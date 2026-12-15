import { merge, createStore, createEvent } from "effector";
const $store = createStore(0, {
    sid: "6bmsk69r",
    name: "$store",
    loc: {
        file: "input.js",
        line: 2,
        column: 15
    }
});
const event = createEvent({
    sid: "dctcq6t5",
    name: "event",
    loc: {
        file: "input.js",
        line: 3,
        column: 14
    }
});
// --- merge ---
const merged = merge([
    event,
    $store.updates
], {
    sid: "axyai0fx",
    name: "merged",
    loc: {
        file: "input.js",
        line: 5,
        column: 15
    }
});
// --- merge: spread (invalid) ---
const mergedSpread = merge(...[
    event,
    $store.updates
], {
    sid: "2nxyosjv",
    name: "mergedSpread",
    loc: {
        file: "input.js",
        line: 7,
        column: 21
    }
});
