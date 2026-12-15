import { createEffect } from "effector";
// --- valid: empty ---
const empty = createEffect({
    sid: "4fc3qfyf",
    name: "empty"
});
// --- valid: with name ---
const name = createEffect("name", {
    sid: "xyhtn0n",
    name: "name"
});
// --- valid: handler ---
const handler = createEffect(()=>0, {
    sid: "4ymqzzve",
    name: "handler"
});
// --- valid: with name & config ---
const nameAndConfig = createEffect("name", {
    sid: "d39n0wtd",
    name: "nameAndConfig",
    and: {
        handler: ()=>0
    }
});
// --- valid: config only ---
const config = createEffect({
    name: "name",
    handler: ()=>0
}, {
    sid: "8r03a3bz",
    name: "config"
});
// --- valid: with config ---
const configured = createEffect({
    name: "name"
}, {
    sid: "7t275mgi",
    name: "configured"
});
