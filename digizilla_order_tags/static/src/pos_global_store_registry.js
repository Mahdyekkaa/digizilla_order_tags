import {registry} from "@web/core/registry";

export const PosGlobalStore = {
    start() {
        let value = null;

        return {
            get() {
                return value;
            },
            set(v) {
                value = v;
            },
            nulls() {
                value = null;
            }

        };
    },
};

registry.category("services").add(
    "pos_global_store",
    PosGlobalStore
);
