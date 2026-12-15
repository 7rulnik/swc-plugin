import { withRegion as _effector$withRegion, clearNode as _effector$clearNode, createNode as _effector$createNode } from 'effector';
const _effector$region = _effector$createNode({
    regional: true
});
import { withFactory as _effector$factory } from 'effector';
import { createEvent, createStore, createEffect } from "effector";
import { invoke } from "@withease/factories";
export var $var;
export const $store = _effector$withRegion(_effector$region, ()=>createStore("", {
        sid: "1y8iqbua"
    }));
export let effectFx = _effector$withRegion(_effector$region, ()=>createEffect({
        sid: "7yi1iluu"
    }));
export default _effector$withRegion(_effector$region, ()=>createEvent({
        sid: "83eyr574"
    }));
export const $$model = _effector$withRegion(_effector$region, ()=>_effector$factory({
        sid: "25ioeksf",
        fn: ()=>invoke(()=>({
                    event: createEvent({
                        sid: "dmtn8qdi"
                    })
                }))
    }));
$var = _effector$withRegion(_effector$region, ()=>createStore(0, {
        sid: "c3itfmj"
    }));
if (import.meta.hot || import.meta.webpackHot) (import.meta.hot || import.meta.webpackHot).dispose(()=>_effector$clearNode(_effector$region));
