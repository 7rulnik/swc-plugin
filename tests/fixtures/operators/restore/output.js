import { restore, createEffect, createEvent } from "effector";
const fx = createEffect({
    sid: "6hh3hz15",
    name: "fx",
    loc: {
        file: "input.js",
        line: 2,
        column: 11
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
// --- valid ---
const $restored = restore(fx, 0, {
    sid: "6joo9pby",
    name: "$restored",
    loc: {
        file: "input.js",
        line: 5,
        column: 18
    }
});
// --- valid ---
const $restoredEvent = restore(event, 0, {
    sid: "a2krtemd",
    name: "$restoredEvent",
    loc: {
        file: "input.js",
        line: 7,
        column: 23
    }
});
// --- valid ---
const $restoredConfig = restore(fx, 0, {
    sid: "9ef607nh",
    name: "$restoredConfig",
    loc: {
        file: "input.js",
        line: 9,
        column: 24
    },
    and: {
        name: "old"
    }
});
// --- invalid: single ---
const $restoredOneArg = restore(fx);
