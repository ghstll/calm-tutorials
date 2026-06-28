module.exports = {
    docs: [
        {
            type: 'doc',
            id: 'index',
            label: 'Home',
        },
        {
            type: 'category',
            label: 'Nodes',
            items: [
                'nodes/customer',
                'nodes/admin',
                'nodes/ecommerce-system',
                'nodes/api-gateway',
                'nodes/order-service',
                'nodes/inventory-service',
                'nodes/payment-service',
                'nodes/order-database',
                'nodes/inventory-database'
            ],
        },
        {
            type: 'category',
            label: 'Relationships',
            items: [
                'relationships/customer-interacts-api-gateway',
                'relationships/admin-interacts-api-gateway',
                'relationships/api-gateway-connects-order-service',
                'relationships/api-gateway-connects-inventory-service',
                'relationships/order-service-connects-payment-service',
                'relationships/order-service-connects-order-database',
                'relationships/inventory-service-connects-inventory-database',
                'relationships/ecommerce-system-composed-of-services-and-databases'
            ],
        },
        {
            type: 'category',
            label: 'Flows',
            items: [
                'flows/order-processing-flow',
                'flows/inventory-check-flow'
            ],
        },
    ],
};

