import { createEvent } from "effector";
// --- valid: empty ---
const empty = createEvent({
    sid: "4fc3qfyf",
    name: "empty"
});
// --- valid: with name ---
const named = createEvent("name", {
    sid: "5jbh0z27",
    name: "named"
});
// --- valid: with config ---
const configured = createEvent({
    name: "name"
}, {
    sid: "83ne8dan",
    name: "configured"
});
// --- valid: member ---
object.test = createEvent({
    sid: "700p9hsp",
    name: "test"
});
