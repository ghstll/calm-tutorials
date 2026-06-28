---
architecture: ../../../architectures/ecommerce-platform.json
node-id: ecommerce-system
id: "ecommerce-system"
title: "E-Commerce Platform"
---

# E-Commerce Platform

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>ecommerce-system</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>E-Commerce Platform</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Overall platform containing the commerce services and databases that process orders end to end.</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>system</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
ecommerce-system[ecommerce-system]:::highlight;
ecommerce-system -- Composed Of --> api-gateway;
ecommerce-system -- Composed Of --> order-service;
ecommerce-system -- Composed Of --> inventory-service;
ecommerce-system -- Composed Of --> payment-service;
ecommerce-system -- Composed Of --> order-database;
ecommerce-system -- Composed Of --> inventory-database;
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
            <td>Platform Team</td>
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
