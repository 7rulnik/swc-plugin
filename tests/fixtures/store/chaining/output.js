import { createEvent, createStore } from "effector";
const event = createEvent({
    sid: "dctcq6t5",
    name: "event"
});
const $store = createStore(0, {
    sid: "p71u4cp",
    name: "$store"
}).on(event, (_, value)=>value);
