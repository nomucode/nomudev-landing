---
title: De una agenda de contactos a un ERP para la industria musical
lang: es
type: erp
summary: Convertí una agenda de contactos en vanilla JS en un ERP en Next.js para la industria musical, con contratos, giras, roles e integraciones.
company: Huming Music
companyUrl: https://huming.pro
year: 2025
role: Tech Lead · Cloud y DevOps
stack: [Next.js, React, JavaScript, Spring Boot, Vertex AI, Google Cloud, CI/CD, Gmail API]
highlights:
  - Dirigí a un equipo de 4 (3 desarrolladores y un diseñador UX/UI) en la migración de vanilla JavaScript a Next.js
  - Consultas con IA a través de Spring Boot y Vertex AI; despliegue en Google Cloud con entornos de producción, preproducción y test
  - Diseño de un marketplace de integraciones, empezando por Gmail y Google
  - Roles para artistas, agencias y promotores; contratos, agenda, proyectos, giras, perfil público del artista y oportunidades de contratación
cover: ../../../assets/projects/huming-erp/integrations.jpg
coverKind: website
metrics:
  - value: "-50%"
    label: de código tras la migración a Next.js
diagram:
  caption: Casi todo el producto vive en Next.js; servicios en Spring Boot se encargan de tareas concretas, como las consultas con IA en Vertex AI. Corre en Google Cloud con test, preproducción y producción, y CI/CD entre ellos.
  layers:
    - label: Usuarios
      nodes:
        - { label: Artistas }
        - { label: Agencias }
        - { label: Promotores }
    - label: Plataforma
      core: true
      nodes:
        - { label: ERP en Next.js, sub: Contratos · Agenda · Proyectos · Giras, accent: true }
        - { label: Marketplace de integraciones, sub: Google · Gmail }
    - label: Servicios
      nodes:
        - { label: Spring Boot, sub: Consultas con IA }
        - { label: Vertex AI }
    - label: Google Cloud
      nodes:
        - { label: Test }
        - { label: Preproducción }
        - { label: Producción, sub: CI/CD entre entornos }
featured: false
order: 6
draft: false
---

## Contexto

[Huming](https://huming.pro) es una plataforma que reúne todo el negocio de la industria musical en un solo sitio: contactos, propuestas, contratos, facturas, giras y campañas. Hoy la usan artistas, agencias y promotores.

## El reto

Cuando lo cogí, el "ERP" era una **agenda de contactos escrita en vanilla JavaScript**. Hacía una sola cosa y no estaba pensada para crecer: cada funcionalidad nueva suponía pelearse con el código en lugar de construir sobre él.

El negocio necesitaba mucho más. Artistas, agencias y promotores trabajan de forma distinta, y todos repartían sus contactos, conciertos, contratos y correo entre herramientas separadas.

## Cómo lo abordé

Entré como **tech lead** de un equipo de cuatro personas: tres desarrolladores y un diseñador UX/UI. Marcaba la dirección técnica, repartía el trabajo y programaba con el equipo.

- **Crecer paso a paso.** En lugar de una reescritura completa y arriesgada, fui añadiendo funcionalidades poco a poco con el producto en marcha y, por el camino, **migré toda la plataforma a Next.js**.
- **Next.js en el centro, Spring Boot donde encaja.** Casi todo el producto vive en Next.js. A su lado, varios servicios de backend se encargan de tareas concretas, entre ellas las **consultas con IA a través de Spring Boot y Vertex AI**.
- **Tres entornos en Google Cloud.** Desplegué la plataforma en GCP con entornos separados de **producción, preproducción y test** y CI/CD entre ellos, para que cada cambio se probara antes de llegar a los usuarios.
- **Un marketplace de integraciones.** Diseñé un marketplace de integraciones para que la plataforma se conectara con las herramientas que la gente ya usa, empezando por **Google y Gmail**: el correo está junto a los contactos y los acuerdos a los que pertenece.
- **Una plataforma, varios tipos de usuario.** Incorporé tipos de usuario para **artistas, agencias y promotores**, cada uno con las vistas y los permisos que necesita su trabajo.
- **Los módulos con los que funciona la industria.** Desarrollé los módulos de **contratos**, **agenda**, **proyectos** y **giras**, el **perfil web público** del artista, el **envío de roster** para agencias y las **oportunidades de contratación**.

## El resultado

- Una agenda de contactos se convirtió en la base de un ERP completo para la industria musical.
- **La mitad de código** tras la migración, en una base moderna en Next.js a la que se le pueden añadir módulos sin empezar de cero.
- Despliegues seguros: cada cambio pasa por test y preproducción en Google Cloud antes de llegar a producción.
- Correo, contratos, conciertos y giras en un solo sitio, para cada perfil de la industria.
