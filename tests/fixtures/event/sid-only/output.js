import { createEvent } from "effector";
// --- valid: empty ---
const empty = createEvent({
    sid: "4fc3qfyf"
});
// --- valid: with name ---
const named = createEvent("name", {
    sid: "5jbh0z27"
});
// --- valid: with config ---
const configured = createEvent({
    name: "name"
}, {
    sid: "83ne8dan"
});
// --- valid: member ---
object.test = createEvent({
    sid: "700p9hsp"
});
