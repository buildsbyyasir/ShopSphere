export const tools = [
  {
    "key": "reorder_point",
    "name": "Inventory reorder point",
    "description": "Estimate when to reorder and how much stock is needed to cover lead time and safety stock.",
    "fields": [
      {
        "key": "averageDailySales",
        "label": "Average daily units sold",
        "type": "number",
        "default": 7
      },
      {
        "key": "supplierLeadDays",
        "label": "Supplier lead time (days)",
        "type": "number",
        "default": 8
      },
      {
        "key": "safetyStock",
        "label": "Safety stock units",
        "type": "number",
        "default": 20
      },
      {
        "key": "currentStock",
        "label": "Current stock units",
        "type": "number",
        "default": 45
      }
    ]
  }
] as const;
