---
architecture: ../../../architectures/ecommerce-platform.json
relationship-id: order-service-connects-order-database
id: "order-service-connects-order-database"
title: "Order Service Connects Order Database"
---

# Order Service Connects Order Database

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>order-service-connects-order-database</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The order service connects to the order database to persist order records.</td>
        </tr>
        <tr>
            <th>Protocol</th>
            <td>JDBC</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
order-service -- Connects --> order-database;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
