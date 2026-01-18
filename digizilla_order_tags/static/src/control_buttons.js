/** @odoo-module **/

import {ProductScreen} from "@point_of_sale/app/screens/product_screen/product_screen";
import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
import { patch } from "@web/core/utils/patch";
import {Component, onWillStart} from "@odoo/owl";
import { Dialog } from "@web/core/dialog/dialog";
import { useService } from "@web/core/utils/hooks";


export class OrderTagsPopup extends Component {
    static components = { Dialog };

    static props = {
        close: Function,
    };

    setup() {
        this.orm = useService("orm");
        this.store = useService("pos_global_store");
        window.__MYSTORE__ = this.store;


        onWillStart(async () => {
           this.records = await this.orm.searchRead("digizilla.order.tags", [], ["name","color"]);
        });
    }

    onSelectTag(tag) {
        this.store.set(tag);
    }

    confirm() {
        this.props.close();
    }

}

OrderTagsPopup.template = "digizilla_order_tags.OrderTagsPopup";

patch(ControlButtons, {
    props: {
        ...ControlButtons.props,
        onClickOrderTags: { type: Function, optional: true },
    },
});


patch(ProductScreen.prototype, {
    onClickOrderTags() {
        this.dialog.add(OrderTagsPopup);
    }

});
