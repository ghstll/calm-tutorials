---
architecture: ../../../architectures/ecommerce-platform.json
relationship-id: ecommerce-system-composed-of-services-and-databases
id: "ecommerce-system-composed-of-services-and-databases"
title: "Ecommerce System Composed Of Services And Databases"
---

# Ecommerce System Composed Of Services And Databases

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>ecommerce-system-composed-of-services-and-databases</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The e-commerce platform is composed of the services and databases that support order processing.</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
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
<p class="empty-message">No metadata defined.</p>
