import { createStore, createEvent } from "effector";
import * as effector from "effector";
// --- units ---
const $plain = createStore(0, {
    sid: "a3pu8eix",
    name: "$plain"
}).on?.(event, fn);
const $argument = maybe?.(createStore(0, {
    sid: "2592jy38",
    name: "$argument"
}));
const $deep = maybe?.call().apply(createEvent({
    sid: "ducoi2xy",
    name: "$deep"
}));
const $member = maybe?.value.map(createStore(0, {
    sid: "u5c3e7d",
    name: "$member"
}));
const $wrapped = (maybe?.value)(createStore(0, {
    sid: "b3y66kfc"
}));
const $inner = maybe?.(createStore(0, {
    sid: "7oejrzel",
    name: "$inner"
})).value;
// --- not units ---
const $callee = createStore?.(0);
const $calleeInner = createStore?.(0).map(fn);
const $namespace = effector?.createStore(0);
const $domain = domain?.createStore(0);
const $after = maybe?.value.createStore(0);
