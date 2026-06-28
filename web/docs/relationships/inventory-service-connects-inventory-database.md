---
architecture: ../../../architectures/ecommerce-platform.json
relationship-id: inventory-service-connects-inventory-database
id: "inventory-service-connects-inventory-database"
title: "Inventory Service Connects Inventory Database"
---

# Inventory Service Connects Inventory Database

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>inventory-service-connects-inventory-database</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The inventory service connects to the inventory database to manage stock data.</td>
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
inventory-service -- Connects --> inventory-database;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
