import { createGate } from "effector-react";
const Gate = createGate({
    and: [],
    or: {
        sid: "6skcr296",
        name: "Gate"
    }
});
const NamedGate = createGate({
    and: [
        "name"
    ],
    or: {
        sid: "8f5pn8hj",
        name: "NamedGate"
    }
});
const ConfiguredGate = createGate({
    and: [
        {
            name: "name"
        }
    ],
    or: {
        sid: "dwjsu5jq",
        name: "ConfiguredGate"
    }
});
const DeafultPropsGate = createGate({
    and: [
        "name",
        {
            x: 1
        }
    ],
    or: {
        sid: "dp8xfvet",
        name: "DeafultPropsGate"
    }
});
