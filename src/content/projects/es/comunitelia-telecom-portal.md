---
title: Un portal de autogestión para las líneas móviles de empresa
lang: es
type: webapp
summary: Desarrollé en Next.js un portal de telefonía donde las empresas gestionan sus líneas, ampliaciones, restricciones, tráfico y auditorías.
company: Comunitelia
companyUrl: https://comunitelia.com
engagement: A través de Infinity Apps, como CTO
year: 2026
role: CTO · Desarrollador full-stack
stack: [Next.js, React, Arquitectura hexagonal, SOAP API, Aire Networks, Telecom]
highlights:
  - Un portal de autogestión para todas las líneas móviles de una empresa, agrupadas por CIF
  - Los clientes contratan ampliaciones y aplican restricciones a sus líneas ellos mismos
  - Tráfico, registro de llamadas y auditorías de seguridad en un solo sitio
  - Desarrollado yo solo desde cero, con arquitectura hexagonal sobre la API SOAP de Aire Networks
cover: ../../../assets/projects/comunitelia-telecom-portal/comunitelia.jpg
coverKind: website
diagram:
  caption: Arquitectura hexagonal. El portal trabaja con acciones de dominio claras y un adaptador SOAP es la única pieza que habla con el operador, así que este puede cambiar sin tocar la lógica de negocio.
  layers:
    - label: Clientes
      nodes:
        - { label: 300 empresas, sub: Líneas agrupadas por CIF }
    - label: Interfaz
      nodes:
        - { label: Portal Next.js, sub: Autogestión, accent: true }
    - label: Dominio
      core: true
      nodes:
        - { label: Líneas y ampliaciones }
        - { label: Restricciones }
        - { label: Tráfico y llamadas }
        - { label: Auditorías de seguridad }
    - label: Adaptador
      nodes:
        - { label: Adaptador SOAP, sub: Acciones de dominio → llamadas SOAP }
    - label: Operador
      nodes:
        - { label: Aire Networks, sub: API SOAP }
metrics:
  - value: "5.000+"
    label: líneas móviles gestionadas
  - value: "300"
    label: empresas clientes
featured: true
order: 2
draft: false
---

## Contexto

[Comunitelia](https://comunitelia.com), del grupo Citelia, ofrece servicios de telecomunicaciones y tecnología a empresas e instituciones públicas: telefonía, conectividad, centralitas virtuales y ciberseguridad.

## El reto

Las empresas clientes suelen tener muchas líneas móviles, a veces repartidas entre varias sociedades del mismo grupo. Cualquier cambio, desde ampliar datos hasta bloquear un servicio o consultar lo que había consumido una línea, pasaba por el equipo de Comunitelia. Lento para el cliente y trabajo repetitivo para el equipo.

## Cómo lo abordé

A través de Infinity Apps, donde era CTO, desarrollé un **portal de telefonía de autogestión en Next.js**, **yo solo y desde cero**:

- **Líneas agrupadas por empresa.** Los clientes ven y gestionan todas sus líneas **por CIF y empresa**, así que un grupo con varias sociedades trabaja desde un único acceso.
- **Operaciones en autoservicio.** Desde el portal **contratan ampliaciones**, **aplican restricciones** y gestionan las opciones de cada línea, sin esperar al equipo.
- **Visibilidad y control.** Pueden consultar el **tráfico**, el **registro de llamadas** y las **auditorías de seguridad** de sus líneas, entre otras opciones.
- **Operar líneas reales.** Para actuar sobre las líneas móviles, el backend se comunica con la **API SOAP de Aire Networks**, el operador mayorista que da el servicio. Fue la parte más difícil: usé **arquitectura hexagonal** para encapsular la API SOAP detrás de un adaptador, de forma que el portal trabaja con acciones de dominio claras en lugar de llamadas SOAP en bruto, y el operador puede cambiar sin tocar la lógica de negocio.

## El resultado

- **300 empresas** gestionan **más de 5.000 líneas móviles** desde el portal: líneas, ampliaciones y restricciones, a cualquier hora.
- El tráfico, las llamadas y las auditorías de seguridad están a la vista del cliente, no solo del operador.
- El equipo de Comunitelia deja de tramitar a mano los cambios rutinarios.
