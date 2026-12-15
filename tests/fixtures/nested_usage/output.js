import { sample, restore, createStore, createEvent } from "effector";
function createTarget(source) {
    return restore(source(), 0, {
        sid: "4vtnw8i2"
    });
}
sample({
    and: [
        {
            clock: createEvent({
                sid: "9n9lb6yg",
                name: "clock"
            }),
            filter: createStore(true, {
                sid: "2uj1uz0s",
                name: "filter"
            }),
            target: createTarget(()=>createEvent({
                    sid: "476imlyk"
                }))
        }
    ],
    or: {
        sid: "298fnn1w"
    }
});
