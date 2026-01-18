from odoo import models, api

class IrConfigParameter(models.Model):
    _inherit = "ir.config_parameter"

    @api.model
    def set_pos_global_value(self, value):
        self.sudo().set_param("pos.global.value", value)
        return True
