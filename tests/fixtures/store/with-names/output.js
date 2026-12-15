import { createStore } from "effector";
// --- valid: push config ---
const $justValue = createStore(0, {
    sid: "cuatajm6",
    name: "$justValue"
});
// --- valid: merge config ---
const $valueAndConfig = createStore(0, {
    sid: "6repsy2a",
    name: "$valueAndConfig",
    and: {
        name: "second-custom"
    }
});
// --- invalid: no value ---
const $invalid = createStore();
// ---
// complex cases
// ---
const cfg = {
    name: "external"
};
// --- inline ---
const $external = createStore(0, {
    sid: "4ddknpur",
    name: "$external",
    and: cfg
});
// --- spread ---
const $spread = createStore(0, {
    sid: "8hqx6nnp",
    name: "$spread",
    and: {
        ...cfg
    }
});
// --- spread + member ---
const $spreadAndMember = createStore(0, {
    sid: "5805iwq",
    name: "$spreadAndMember",
    and: {
        ...cfg,
        skipVoid: true
    }
});
