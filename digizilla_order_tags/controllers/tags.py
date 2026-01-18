from odoo import http
from odoo.http import request

class CustomAPI(http.Controller):

    @http.route('/api/create/color', type='http', auth='none', methods=['POST'], csrf=False)
    def create_color(self, **kwargs):
        name = request.params.get('name')
        color = request.params.get('color')

        if not name or not color:
            return request.make_json_response({
                'status': 'error',
                'message': 'name and color are required'
            })

        record = request.env['digizilla.order.tags'].sudo().create({
            'name': name,
            'color': int(color),
        })

        return request.make_json_response({
            'status': 'success',
            'id': record.id,
            'name': record.name,
            'color': record.color,
        })
