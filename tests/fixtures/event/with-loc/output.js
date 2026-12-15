import { createEvent } from "effector";
// --- valid: empty ---
const empty = createEvent({
    sid: "4fc3qfyf",
    loc: {
        file: "input.js",
        line: 3,
        column: 14
    }
});
// --- valid: with name ---
const named = createEvent("name", {
    sid: "5jbh0z27",
    loc: {
        file: "input.js",
        line: 5,
        column: 14
    }
});
// --- valid: with config ---
const configured = createEvent({
    name: "name"
}, {
    sid: "83ne8dan",
    loc: {
        file: "input.js",
        line: 7,
        column: 19
    }
});
// --- valid: member ---
object.test = createEvent({
    sid: "700p9hsp",
    loc: {
        file: "input.js",
        line: 9,
        column: 14
    }
});
