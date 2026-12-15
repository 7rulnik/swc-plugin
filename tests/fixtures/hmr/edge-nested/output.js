import { withRegion as _effector$withRegion, clearNode as _effector$clearNode, createNode as _effector$createNode } from 'effector';
const _effector$region = _effector$createNode({
    regional: true
});
import { sample, createStore, createEvent } from "effector";
const $count = _effector$withRegion(_effector$region, ()=>createStore(0, {
        sid: "ctbwrxlt"
    }));
const increment = _effector$withRegion(_effector$region, ()=>createEvent({
        sid: "ar0j6h4g"
    }));
if (true) {
    _effector$withRegion(_effector$region, ()=>sample({
            and: [
                {
                    clock: increment,
                    source: $count,
                    fn: (count)=>count + 1,
                    target: $count
                }
            ],
            or: {
                sid: "awh535no"
            }
        }));
}
if (module.hot) module.hot.dispose(()=>_effector$clearNode(_effector$region));
