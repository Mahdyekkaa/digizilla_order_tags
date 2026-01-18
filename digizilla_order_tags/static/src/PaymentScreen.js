import {PaymentScreen} from "@point_of_sale/app/screens/payment_screen/payment_screen";
import {useService} from "@web/core/utils/hooks";
import {registry} from "@web/core/registry";
import {AlertDialog} from "@web/core/confirmation_dialog/confirmation_dialog";

export class MyPaymentScreen extends PaymentScreen {
    setup() {
        super.setup();
        this.store = useService("pos_global_store");
        this.orm = useService("orm");
    }

    async saveToSystemParameter(value) {
        await this.orm.call(
            "ir.config_parameter",
            "set_pos_global_value",
            [],
            {value: value}
        );
    }


    async validateOrder(isForceValidate) {
        if (!this.store.get()) {
            this.dialog.add(AlertDialog, {
                title: "Missing Data",
                body: "Please select tag first",
            });
            return;
        }

        const value = this.store.get();
        await this.saveToSystemParameter(value);

        await super.validateOrder(isForceValidate);
    }

}

registry.category("pos_screens").add(
    "PaymentScreen",
    MyPaymentScreen,
    {force: true}
);
