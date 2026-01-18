# -*- coding: utf-8 -*-

from odoo import models, fields, api


class DigizillaOrderTags(models.Model):
    _name = 'digizilla.order.tags'
    _description = 'Digizilla Order Tags'
    _order = 'name'

    name = fields.Char(string='Tag', required=True)
    color = fields.Integer(string='Color')

