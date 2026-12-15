import { createDomain } from "effector";
import { importedDomain } from "./local-file";
const created = createDomain("created", {
    sid: "8yvcxcie",
    name: "created",
    loc: {
        file: "input.js",
        line: 4,
        column: 16
    }
});
// --- event ---
const event = created.createEvent({
    sid: "9z5axqax",
    name: "event",
    loc: {
        file: "input.js",
        line: 6,
        column: 14
    }
});
const eventShort = created.event({
    sid: "dg2u47sr",
    name: "eventShort",
    loc: {
        file: "input.js",
        line: 7,
        column: 19
    }
});
const eventImported = importedDomain.event("name", {
    sid: "da0k46d1",
    name: "eventImported",
    loc: {
        file: "input.js",
        line: 8,
        column: 22
    }
});
// --- effect ---
const effect = created.createEffect(()=>0, {
    sid: "amqr8ufi",
    name: "effect",
    loc: {
        file: "input.js",
        line: 10,
        column: 15
    }
});
const effectShort = created.effect({
    handler: ()=>0
}, {
    sid: "14dt4qcv",
    name: "effectShort",
    loc: {
        file: "input.js",
        line: 11,
        column: 20
    }
});
const effectImported = importedDomain.effect(()=>0, {
    sid: "a4qrhsqg",
    name: "effectImported",
    loc: {
        file: "input.js",
        line: 12,
        column: 23
    },
    and: {
        name: "name"
    }
});
// --- store ---
const store = created.createStore(0, {
    sid: "bd2ehkqn",
    name: "store",
    loc: {
        file: "input.js",
        line: 14,
        column: 14
    }
});
const storeShort = created.store(0, {
    sid: "bbzmtbnb",
    name: "storeShort",
    loc: {
        file: "input.js",
        line: 15,
        column: 19
    },
    and: {
        name: "short"
    }
});
const storeImported = importedDomain.store("value", {
    sid: "8grydp4p",
    name: "storeImported",
    loc: {
        file: "input.js",
        line: 16,
        column: 22
    }
});
// --- domain ---
const domain = created.createDomain({
    sid: "bjfhll8w",
    name: "domain",
    loc: {
        file: "input.js",
        line: 18,
        column: 15
    }
});
const domainShort = created.domain("name", {
    sid: "5jkpxqkb",
    name: "domainShort",
    loc: {
        file: "input.js",
        line: 19,
        column: 20
    }
});
const domainImported = importedDomain.domain({
    sid: "7mnzw2u9",
    name: "domainImported",
    loc: {
        file: "input.js",
        line: 20,
        column: 23
    }
});
