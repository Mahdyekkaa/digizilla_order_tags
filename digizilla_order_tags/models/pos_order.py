from odoo import models, api , fields

class PosOrder(models.Model):
    _inherit = "pos.order"

    color = fields.Integer(string='Color')

    @api.model
    def create(self, vals):
        param_value = self.env["ir.config_parameter"].sudo().get_param(
            "pos.global.value"
        )

        if param_value:
            vals["color"] = param_value

        return super().create(vals)
