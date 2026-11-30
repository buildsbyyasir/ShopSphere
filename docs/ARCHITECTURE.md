# Architecture — ShopSphere

Browser UI → NestJS API → JWT guard → tenant-scoped service → Prisma → MySQL. Each organization owns its records, related records, and activity events. The project config defines valid statuses, actions, fields, and related module types.

## Workflow
draft → active → out_of_stock → archived

## Related modules
Stores, Orders, Customers, Coupons, Order lines


## Python analytics service

A private FastAPI sidecar in `python-service/` implements the domain calculator and product-specific analytics. The authenticated NestJS API calls it using `PYTHON_SERVICE_URL`; the browser never calls the Python service directly.
