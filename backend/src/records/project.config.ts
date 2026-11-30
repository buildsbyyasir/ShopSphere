export const project = {
  "name": "ShopSphere",
  "tagline": "Operate products, stock, and orders across online stores.",
  "description": "An e-commerce operations workspace for stores, product catalogs, inventory, customers, orders, coupons, and fulfillment.",
  "entity": "Product",
  "plural": "Products",
  "statuses": [
    "draft",
    "active",
    "out_of_stock",
    "archived"
  ],
  "defaultStatus": "draft",
  "actions": [
    {
      "key": "activate",
      "label": "Activate",
      "status": "active"
    },
    {
      "key": "mark_out_of_stock",
      "label": "Mark Out Of Stock",
      "status": "out_of_stock"
    },
    {
      "key": "archive",
      "label": "Archive",
      "status": "archived"
    },
    {
      "key": "relist",
      "label": "Relist",
      "status": "active"
    }
  ],
  "fields": [
    {
      "key": "sku",
      "label": "SKU",
      "type": "text"
    },
    {
      "key": "category",
      "label": "Category",
      "type": "text"
    },
    {
      "key": "price",
      "label": "Price",
      "type": "number"
    },
    {
      "key": "stock",
      "label": "Stock quantity",
      "type": "number"
    },
    {
      "key": "storeName",
      "label": "Store",
      "type": "text"
    },
    {
      "key": "vendor",
      "label": "Vendor",
      "type": "text"
    }
  ],
  "children": [
    "Stores",
    "Orders",
    "Customers",
    "Coupons",
    "Order lines"
  ],
  "delegate": "product"
} as const;
