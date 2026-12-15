import { withRegion as _effector$withRegion, clearNode as _effector$clearNode, createNode as _effector$createNode } from 'effector';
const _effector$region = _effector$createNode({
    regional: true
});
import { withFactory as _effector$factory } from 'effector';
import { createEvent, createStore, createEffect } from "effector";
import { invoke, createFactory } from "@withease/factories";
const correct = _effector$withRegion(_effector$region, ()=>_effector$factory({
        sid: "159b70oq",
        fn: ()=>createFactory(()=>{
                const $si = createStore(0, {
                    sid: "da3ultvr"
                });
                const ei = createEvent({
                    sid: "2cjpe77t"
                });
                const iFx = createEffect(()=>{}, {
                    sid: "4e44xqcg"
                });
                return {
                    $si,
                    ei,
                    iFx
                };
            })
    }));
function incorrect() {
    const $si = createStore(0, {
        sid: "4yzriq4k"
    });
    const ei = createEvent({
        sid: "bun621ej"
    });
    const iFx = createEffect(()=>{}, {
        sid: "3nu9nf8n"
    });
    return {
        $si,
        ei,
        iFx
    };
}
const arrow = ()=>createStore(0, {
        sid: "3gx3mmt3"
    });
export const $$model = {
    correct: _effector$withRegion(_effector$region, ()=>_effector$factory({
            sid: "9irrct5s",
            fn: ()=>invoke(correct)
        })),
    incorrect: incorrect(),
    arrow: arrow()
};
if (module.hot) module.hot.dispose(()=>_effector$clearNode(_effector$region));
