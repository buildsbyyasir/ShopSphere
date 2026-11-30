import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata:Metadata={title:"ShopSphere | Workspace",description:"An e-commerce operations workspace for stores, product catalogs, inventory, customers, orders, coupons, and fulfillment."};
export default function RootLayout({children}:Readonly<{children:ReactNode}>){return <html lang="en"><body>{children}</body></html>}
