---
architecture: ../../architectures/ecommerce-platform.json
id: index
title: Welcome to CALM Documentation
sidebar_position: 1
slug: /
---

# Welcome to CALM Documentation

This documentation is generated from the **CALM Architecture-as-Code** model.

## High Level Architecture
```mermaid
---
config:
  theme: base
  themeVariables:
    fontFamily: -apple-system, BlinkMacSystemFont, 'Segoe WPC', 'Segoe UI', system-ui, 'Ubuntu', sans-serif
    darkMode: false
    fontSize: 14px
    edgeLabelBackground: '#d5d7e1'
    lineColor: '#000000'
---
%%{init: {"layout": "elk", "flowchart": {"htmlLabels": false}}}%%
flowchart TB
classDef boundary fill:#e1e4f0,stroke:#204485,stroke-dasharray: 5 4,stroke-width:1px,color:#000000;
classDef node fill:#eef1ff,stroke:#007dff,stroke-width:1px,color:#000000;
classDef iface fill:#f0f0f0,stroke:#b6b6b6,stroke-width:1px,font-size:10px,color:#000000;
classDef highlight fill:#fdf7ec,stroke:#f0c060,stroke-width:1px,color:#000000;

        subgraph ecommerce-system["E-Commerce Platform"]
        direction TB
            api-gateway["API Gateway"]:::node
            inventory-database["Inventory Database"]:::node
            inventory-service["Inventory Service"]:::node
            order-database["Order Database"]:::node
            order-service["Order Service"]:::node
            payment-service["Payment Service"]:::node
        end
        class ecommerce-system boundary

    admin["Admin"]:::node
    customer["Customer"]:::node

    customer -->|The customer interacts with the API gateway to place and track orders.| api-gateway
    admin -->|The admin interacts with the API gateway to manage orders and inventory.| api-gateway
    api-gateway -->|The API gateway connects to the order service for order processing requests.| order-service
    api-gateway -->|The API gateway connects to the inventory service for stock checks and reservations.| inventory-service
    order-service -->|The order service connects to the payment service.| payment-service
    order-service -->|The order service connects to the order database to persist order records.| order-database
    inventory-service -->|The inventory service connects to the inventory database to manage stock data.| inventory-database



```

## Nodes
- [Customer](nodes/customer)
- [Admin](nodes/admin)
- [E-Commerce Platform](nodes/ecommerce-system)
- [API Gateway](nodes/api-gateway)
- [Order Service](nodes/order-service)
- [Inventory Service](nodes/inventory-service)
- [Payment Service](nodes/payment-service)
- [Order Database](nodes/order-database)
- [Inventory Database](nodes/inventory-database)

## Relationships
- [Customer Interacts Api Gateway](relationships/customer-interacts-api-gateway)
- [Admin Interacts Api Gateway](relationships/admin-interacts-api-gateway)
- [Api Gateway Connects Order Service](relationships/api-gateway-connects-order-service)
- [Api Gateway Connects Inventory Service](relationships/api-gateway-connects-inventory-service)
- [Order Service Connects Payment Service](relationships/order-service-connects-payment-service)
- [Order Service Connects Order Database](relationships/order-service-connects-order-database)
- [Inventory Service Connects Inventory Database](relationships/inventory-service-connects-inventory-database)
- [Ecommerce System Composed Of Services And Databases](relationships/ecommerce-system-composed-of-services-and-databases)

## Flows
- [Customer Order Processing](flows/order-processing-flow)
- [Inventory Stock Check](flows/inventory-check-flow)

## Metadata
<div class="table-container">
    <table>
        <thead>
        <tr>
            <th>Key</th>
            <th>Value</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <th>Owner</th>
            <td>owner@example.com</td>
        </tr>
        <tr>
            <th>Version</th>
            <td>1.0.0</td>
        </tr>
        <tr>
            <th>Created</th>
            <td>2026-06-27</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>E-commerce order processing platform</td>
        </tr>
        <tr>
            <th>Tags</th>
            <td>ecommerce, microservices, orders</td>
        </tr>
        </tbody>
    </table>
</div>

## ADRs
_No ADRs defined._
