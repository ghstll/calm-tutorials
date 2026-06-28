---
architecture: ../../../architectures/ecommerce-platform.json
node-id: inventory-service
id: "inventory-service"
title: "Inventory Service"
---

# Inventory Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>inventory-service</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Inventory Service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Service that checks stock levels and reserves inventory for orders.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>service</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<div class="table-container">
    <table>
        <thead>
        <tr>
            <th>Unique Id</th>
            <th>Host</th>
            <th>Port</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td>inventory-service-interface</td>
            <td>inventory.example.com</td>
            <td>443</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
inventory-service[inventory-service]:::highlight;
api-gateway -- Connects --> inventory-service;
inventory-service -- Connects --> inventory-database;
ecommerce-system -- Composed Of --> inventory-service;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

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
            <th>Tech Owner</th>
            <td>Inventory Team</td>
        </tr>
        <tr>
            <th>Repository</th>
            <td>https://github.com/example/inventory-service</td>
        </tr>
        <tr>
            <th>Deployment Type</th>
            <td>container</td>
        </tr>
        <tr>
            <th>Sla Tier</th>
            <td>tier-1</td>
        </tr>
        </tbody>
    </table>
</div>
