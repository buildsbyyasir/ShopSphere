# ShopSphere domain tool

Inventory reorder point: Estimate when to reorder and how much stock is needed to cover lead time and safety stock.

Endpoint: `POST /api/tools/execute` with `{"tool": "reorder_point", "input": {"averageDailySales": 7, "supplierLeadDays": 8, "safetyStock": 20, "currentStock": 45}}`. Authenticated workspace token required.
