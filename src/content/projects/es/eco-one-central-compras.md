---
title: Una central de compras y un área privada para más de 500 hoteles
lang: es
type: erp
summary: Diseñé desde cero una central de compras sobre Shopify y Supabase, con pedidos, facturas, incidencias y métricas para 500+ hoteles.
company: ECO-ONE
companyUrl: https://eco-one.es
engagement: A través de Infinity Apps, como CTO
year: 2026
role: CTO · Desarrollador full-stack
stack: [Next.js, Shopify API, Supabase, PostgreSQL, ERP, Dashboards]
highlights:
  - Diseñada, desarrollada y puesta en marcha desde cero, yo solo, en 3 semanas
  - Un ERP propio sobre Shopify, con Supabase como capa de datos
  - Los hoteles combinan productos de ECO-ONE y externos en un mismo carrito de Shopify
  - Pedidos, facturas, incidencias y métricas en el área privada de cada hotel
cover: ../../../assets/projects/eco-one-central-compras/central-compras.jpg
coverKind: website
metrics:
  - value: "500+"
    label: hoteles la usan a diario
  - value: "3 semanas"
    label: de cero a producción, yo solo
diagram:
  caption: Shopify se encarga del catálogo, el carrito y el pago. Una aplicación Next.js con Supabase añade la lógica de ERP que Shopify no tiene y un área privada para cada hotel.
  layers:
    - label: Clientes
      nodes:
        - { label: 500+ hoteles, sub: Un área privada cada uno }
    - label: Aplicación
      nodes:
        - { label: Next.js, sub: Central de compras + área privada, accent: true }
    - label: Lógica de ERP
      core: true
      nodes:
        - { label: Carrito mixto, sub: Productos ECO-ONE + externos }
        - { label: Pedidos y facturas }
        - { label: Métricas de compra }
        - { label: Incidencias }
    - label: Comercio y datos
      nodes:
        - { label: API de Shopify, sub: Catálogo · Carrito · Pago }
        - { label: Supabase, sub: PostgreSQL }
featured: true
order: 1
draft: false
links:
  live: https://onecentraldecompras.es
---

## Contexto

[ECO-ONE](https://eco-one.es) ayuda a los hoteles a ser más sostenibles: formación, eficiencia energética, mobiliario con segunda vida y una **central de compras** con la que los hoteles independientes consiguen precio de cadena en equipamiento y suministros. Yo desarrollé esa central de compras, [ONE Central de Compras](https://onecentraldecompras.es), junto con el área privada de los hoteles.

## El reto

Los hoteles necesitaban un único sitio donde comprarlo todo: los productos sostenibles de ECO-ONE y los de proveedores externos. Y, una vez comprado, seguir sus pedidos, tener sus facturas y comunicar incidencias, sin correos ni hojas de cálculo de por medio.

Una tienda online sin más no llegaba. Shopify resuelve bien el catálogo y el pago, pero no la lógica de negocio de una central de compras.

## Cómo lo abordé

Lo llevé **desde cero hasta producción yo solo en tres semanas**: diseño, desarrollo e implementación.

- **Un ERP dentro de Shopify.** Usé la **API de Shopify** para el catálogo, el carrito y el pago, y desarrollé una aplicación en **Next.js** con **Supabase** como capa de datos propia. Encima corre la lógica que Shopify no tiene.
- **Un carrito para todo.** Los hoteles pueden añadir **tanto productos de ECO-ONE como productos externos** al mismo carrito de Shopify y pedirlos de una vez.
- **Un área privada para cada hotel.** Cada hotel tiene su propio panel con **métricas de compra**, **gestión de pedidos**, **facturas** y **registro de incidencias**, entre otras funciones.

## El resultado

- **Todos los hoteles de ECO-ONE, más de 500**, compran y gestionan sus pedidos desde la plataforma.
- Pedidos, facturas e incidencias en un solo sitio, para los hoteles y para el equipo de ECO-ONE.
- Una central de compras que crece sobre Shopify sin quedar limitada por él.
