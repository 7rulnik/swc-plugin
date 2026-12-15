import { createDomain } from "effector";
// --- valid: empty ---
const domain = createDomain({
    sid: "7faoslpt",
    name: "domain",
    loc: {
        file: "input.js",
        line: 3,
        column: 15
    }
});
// --- valid: named ---
const domainWithName = createDomain("name", {
    sid: "cuyuf9oa",
    name: "domainWithName",
    loc: {
        file: "input.js",
        line: 5,
        column: 23
    }
});
// --- valid: config ---
const domainWithConfig = createDomain({
    name: "name"
}, {
    sid: "2oc4i84b",
    name: "domainWithConfig",
    loc: {
        file: "input.js",
        line: 7,
        column: 25
    }
});
// --- valid: name + confug ---
const domainComplete = createDomain("name", {
    sid: "9byqqfpw",
    name: "domainComplete",
    loc: {
        file: "input.js",
        line: 9,
        column: 23
    },
    and: {
        domain
    }
});
