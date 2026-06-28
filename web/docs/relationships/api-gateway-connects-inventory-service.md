---
architecture: ../../../architectures/ecommerce-platform.json
relationship-id: api-gateway-connects-inventory-service
id: "api-gateway-connects-inventory-service"
title: "Api Gateway Connects Inventory Service"
---

# Api Gateway Connects Inventory Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>api-gateway-connects-inventory-service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The API gateway connects to the inventory service for stock checks and reservations.</td>
        </tr>
        <tr>
            <th>Protocol</th>
            <td>HTTPS</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
api-gateway -- Connects --> inventory-service;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
