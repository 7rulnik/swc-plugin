import { createStore } from "effector";
const $value = createStore("foo", {
    sid: "9cc1dnjd",
    name: "$value",
    loc: {
        file: "input.js",
        line: 3,
        column: 15
    }
});
const $withEmptyConfig = createStore("h", {
    sid: "2mhpxitw",
    name: "$withEmptyConfig",
    loc: {
        file: "input.js",
        line: 4,
        column: 25
    },
    and: {}
});
const $withInvalidConfig = createStore("h", {
    sid: "aypeuhn0",
    name: "$withInvalidConfig",
    loc: {
        file: "input.js",
        line: 5,
        column: 27
    },
    and: 23020
});
const config = {
    option: 0
};
const $withExternalConfig = createStore(null, {
    sid: "4zzs8ebl",
    name: "$withExternalConfig",
    loc: {
        file: "input.js",
        line: 8,
        column: 28
    },
    and: config
});
const f = (a)=>createStore(a, {
        sid: "chpcjma7",
        name: "f",
        loc: {
            file: "input.js",
            line: 10,
            column: 17
        }
    });
const { sid } = createStore(null, {
    sid: "bv8hu42q",
    loc: {
        file: "input.js",
        line: 12,
        column: 16
    }
});
const { shortName } = createStore(null, {
    sid: "7pfrxbgx",
    loc: {
        file: "input.js",
        line: 13,
        column: 22
    },
    and: {
        name: "foo"
    }
});
createStore(null, {
    sid: "2mswfl6a",
    loc: {
        file: "input.js",
        line: 15,
        column: 0
    }
});
// --- shadowing ---
{
    const incorrect = createStore1(null);
    function createStore1() {}
}{
    const createStore = ()=>{};
    if (true) {
        const incorrect = createStore(null);
    }
}
