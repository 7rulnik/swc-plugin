import { createStore } from "effector";
// --- named ---
const $new = new Wrapper(createStore(0, {
    sid: "1fmbjkln",
    name: "$new"
}));
const $tagged = tag`${createStore(0, {
    sid: "1faxvgog",
    name: "$tagged"
})}`;
const $arrow = ()=>createStore(0, {
        sid: "33pg26of",
        name: "$arrow"
    });
// --- not named: arguments of calls ---
const $call = wrap(createStore(0, {
    sid: "9gbtni0t"
}));
const $import = import(createStore(0, {
    sid: "3s324ua6"
}));
const $super = class extends Base {
    constructor(){
        super(createStore(0, {
            sid: "92yvqfsd"
        }));
    }
};
