import { withFactory as _effector$factory } from 'effector';
import { createEvent, createStore } from "effector";
import { debounce, or, not } from "patronum";
import { delay } from "patronum/delay";
import { createQuery } from "@farfetched/core";
import { invoke } from "@withease/factories";
const event = createEvent({
    sid: "5g3tbsgj",
    name: "event"
});
_effector$factory({
    sid: "2wiwacp2",
    method: "debounce",
    fn: ()=>debounce({
            source: _effector$factory({
                sid: "c8j8muel",
                name: "source",
                method: "invoke",
                fn: ()=>invoke(()=>createCounter({
                            value: _effector$factory({
                                sid: "7okkf3s2",
                                name: "value",
                                method: "delay",
                                fn: ()=>delay(event, 100)
                            })
                        }))
            }),
            timeout: 100,
            target: _effector$factory({
                sid: "3zdfbz9e",
                name: "target",
                method: "createQuery",
                fn: ()=>createQuery({
                        handler: async ()=>null
                    })
            }).start
        })
});
// --- nested `not` should not receive $c as `name` ---
const $a = createStore(true, {
    sid: "43jq59l4",
    name: "$a"
});
const $c = _effector$factory({
    sid: "3dmz7oj5",
    name: "$c",
    method: "or",
    fn: ()=>or($a, _effector$factory({
            sid: "259rrtyx",
            method: "not",
            fn: ()=>not($a)
        }))
});
