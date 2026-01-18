{
    'name': 'Digizilla Order Tags',
    'version': '18.0.1.0.0',
    'category': 'Point of Sale',
    'summary': 'Order Tags for Point of Sale',
    'description': """
        This module adds order tags functionality to Point of Sale.
        Allows creating tags with colors for POS orders.
    """,
    'depends': ['point_of_sale'],
    'data': [
        'security/ir.model.access.csv',
        'views/digizilla_order_tags_views.xml',
        'views/pos_order.xml',
    ],
    'assets': {
        'point_of_sale._assets_pos': [
            'digizilla_order_tags/static/src/**/*',
        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,
    'license': 'LGPL-3',
}
