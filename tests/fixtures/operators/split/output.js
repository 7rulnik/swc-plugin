import { createStore, createEvent, split } from "effector";
// === split ===
const $store = createStore([], {
    sid: "8zzjfhqf",
    name: "$store"
});
const event = createEvent({
    sid: "c5wvoeqs",
    name: "event"
});
// --- split object ---
const splitObject = split({
    and: [
        $store,
        {
            empty: (list)=>list.length === 0
        }
    ],
    or: {
        sid: "6bqq5s7a"
    }
});
// --- split object: anonymous ---
split({
    and: [
        $store,
        {
            empty: (list)=>list.length === 0
        }
    ],
    or: {
        sid: "2jxr2t7v"
    }
});
// --- split with cases ---
const splitCases = split({
    and: [
        {
            source: $store,
            match: {
                empty: (list)=>list.length === 0
            },
            cases: {
                empty: event
            }
        }
    ],
    or: {
        sid: "7avki4cu"
    }
});
// --- split with cases: anonymous ---
split({
    and: [
        {
            source: $store,
            match: {
                empty: (list)=>list.length === 0
            },
            cases: {
                empty: event
            }
        }
    ],
    or: {
        sid: "3sv4hv6x"
    }
});
// --- split + spread args ---
const spread = [
    $store,
    {
        empty: (list)=>list.length === 0
    }
];
const splitWithSpread = split({
    and: [
        ...spread
    ],
    or: {
        sid: "aqnqz16p"
    }
});
// --- split + defined config ---
const config = {
    source: $store,
    match: {
        empty: (list)=>list.length === 0
    },
    cases: {
        empty: event
    }
};
const splitWithConfig = split({
    and: [
        config
    ],
    or: {
        sid: "7jk7y3a1"
    }
});
// --- split: factory ---
const f = ()=>split({
        and: [
            $store,
            {
                empty: (list)=>list.length === 0
            }
        ],
        or: {
            sid: "akclpqhy"
        }
    });
// --- split: shadowed ---
{
    // --- split: shadowed with fn ---
    split1({
        source: $store,
        match: {
            empty: (list)=>list.length === 0
        },
        cases: {
            empty: event
        }
    });
    function split1() {}
}// --- split: shadowed with variable ---
{
    const split = ()=>{};
    if (true) {
        split({
            source: $store,
            match: {
                empty: (list)=>list.length === 0
            },
            cases: {
                empty: event
            }
        });
    }
}
