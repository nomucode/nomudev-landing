---
title: A purchasing platform and private area for 500+ hotels
lang: en
type: erp
summary: Designed and built from scratch a purchasing hub on Shopify and Supabase, with orders, invoices, incidents and metrics for 500+ hotels.
company: ECO-ONE
companyUrl: https://eco-one.es
engagement: Through Infinity Apps, as CTO
year: 2026
role: CTO · Full-stack Developer
stack: [Next.js, Shopify API, Supabase, PostgreSQL, ERP, Dashboards]
highlights:
  - Designed, built and launched from scratch, on my own, in 3 weeks
  - A custom ERP on top of Shopify, with Supabase as its own data layer
  - Hotels mix ECO-ONE and external products in a single Shopify cart
  - Orders, invoices, incidents and metrics in each hotel's private area
cover: ../../../assets/projects/eco-one-central-compras/central-compras.jpg
coverKind: website
metrics:
  - value: "500+"
    label: hotels use it every day
  - value: "3 weeks"
    label: from scratch to production, on my own
diagram:
  caption: Shopify handles the catalogue, cart and checkout. A Next.js app with Supabase adds the ERP logic Shopify does not have, and a private area for each hotel.
  layers:
    - label: Clients
      nodes:
        - { label: 500+ hotels, sub: A private area each }
    - label: App
      nodes:
        - { label: Next.js, sub: Purchasing hub + private area, accent: true }
    - label: ERP logic
      core: true
      nodes:
        - { label: Mixed cart, sub: ECO-ONE + external products }
        - { label: Orders & invoices }
        - { label: Purchase metrics }
        - { label: Incidents }
    - label: Commerce & data
      nodes:
        - { label: Shopify API, sub: Catalogue · Cart · Checkout }
        - { label: Supabase, sub: PostgreSQL }
featured: true
order: 1
draft: false
links:
  live: https://onecentraldecompras.es
---

## Context

[ECO-ONE](https://eco-one.es) helps hotels become more sustainable: training, energy efficiency, furniture with a second life and a **purchasing hub** that gets independent hotels chain prices on equipment and supplies. I built its purchasing hub, [ONE Central de Compras](https://onecentraldecompras.es), together with the hotels' private area.

## The challenge

Hotels needed one place to buy everything: ECO-ONE's own sustainable products and products from external suppliers. And once they had bought, they needed to follow up on orders, get their invoices and report problems, without emails and spreadsheets in between.

A plain online shop could not do that. Shopify handles the catalogue and the checkout well, but not the business logic of a purchasing hub.

## The approach

I took it **from scratch to production on my own in three weeks**: design, development and launch.

- **An ERP inside Shopify.** I used the **Shopify API** for the catalogue, cart and checkout, and built a **Next.js** application with **Supabase** as its own data layer. On top of it runs the logic Shopify does not have.
- **One cart for everything.** Hotels can add **both ECO-ONE products and external products** to the same Shopify cart, and order them in one go.
- **A private area for each hotel.** Every hotel has its own dashboard with **purchase metrics**, **order management**, **invoices** and **incident reporting**, among other features.

## The result

- **All of ECO-ONE's hotels, more than 500**, buy and manage their orders through the platform.
- Orders, invoices and incidents in one place, for the hotels and for the ECO-ONE team.
- A purchasing hub that grows on top of Shopify without being limited by it.
