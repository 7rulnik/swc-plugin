import { withFactory as _effector$factory } from 'effector';
import { parentFactory } from "../parent";
import { siblingFactory } from "./sibling";
import { notFactory } from "./not-factory";
// --- parent ---
_effector$factory({
    sid: "v0sogvz",
    method: "parentFactory",
    fn: ()=>parentFactory()
});
// --- sibling ---
_effector$factory({
    sid: "2jxr2t7v",
    method: "siblingFactory",
    fn: ()=>siblingFactory()
});
// --- not factory ---
notFactory();
