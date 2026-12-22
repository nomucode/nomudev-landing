---
title: Reconstruir una plataforma de venta de entradas sin infraestructura
lang: es
type: cloud
summary: Reconstruí una ticketera que había perdido toda su infraestructura. De Azure a GCP, 3 entornos en 1 semana y operativa en 4.
company: Confidencial · Startup de entradas
engagement: A través de Huming Music, dentro de las integraciones entre startups de Lanzadera
year: 2025
role: Tech Lead · Cloud y DevOps
stack: [Google Cloud, Terraform, Cloud Run, GKE, Next.js, FastAPI, MongoDB Atlas, Vertex AI, LangChain, Blockchain]
highlights:
  - Toda la infraestructura recreada desde cero, migrando de Azure a Google Cloud
  - Infraestructura y CI/CD de 3 entornos montados por mí solo en una semana
  - Base de datos recuperada y credenciales y configuración reconstruidas
  - Incorporación, formación y dirección de un equipo de 4 desarrolladores con Jira
metrics:
  - value: 1 semana
    label: infraestructura + CI/CD en 3 entornos, montados por mí solo
  - value: 4 semanas
    label: de cero a totalmente operativa
  - value: "4"
    label: desarrolladores a mi cargo
diagram:
  caption: Reconstruida en Google Cloud con Terraform. La misma infraestructura como código crea desarrollo, staging y producción, cada uno con su pipeline de CI/CD.
  layers:
    - label: Antes
      nodes:
        - { label: Azure, sub: Infraestructura perdida }
    - label: Infraestructura como código
      core: true
      nodes:
        - { label: Terraform, sub: Entornos reproducibles, accent: true }
    - label: Google Cloud
      nodes:
        - { label: Cloud Run }
        - { label: GKE }
        - { label: Compute Engine }
        - { label: Cloud Build, sub: CI/CD }
    - label: Entornos
      nodes:
        - { label: Desarrollo }
        - { label: Staging }
        - { label: Producción }
    - label: Producto
      nodes:
        - { label: Frontend Next.js }
        - { label: Backend FastAPI }
        - { label: MongoDB Atlas, sub: Base de datos recuperada }
featured: false
order: 20
draft: false
---

## Contexto

Una startup de venta de entradas de Valencia con base en **Lanzadera**, la aceleradora de empresas. Yo trabajaba en Huming Music, otra startup de Lanzadera del sector musical, donde desarrollaba integraciones entre varias empresas del ecosistema. Así fue como entré a resolver este problema.

El producto funcionaba con un frontend en **Next.js**, un backend en **FastAPI** y **MongoDB**, con funcionalidades basadas en LLMs sobre **Vertex AI** y **LangChain**, y un sistema basado en **blockchain**.

## El reto

La plataforma estaba caída y casi nada de lo que rodeaba al código había sobrevivido. Estaba alojada en **Azure** y se había perdido toda la capa de infraestructura: **credenciales, archivos `.env`, la base de datos y los pipelines de CI/CD**. Hubo que recrearlo todo desde cero, hasta el cambio de dominio.

## Cómo lo abordé

- **Primero la infraestructura, yo solo.** Antes de que entrara el equipo, monté la base por mi cuenta para que se encontraran un entorno funcionando y no una página en blanco.
- **Infraestructura como código en Google Cloud.** Reconstruí la plataforma en **GCP** con **Terraform**, usando **Cloud Run**, **GKE**, **Compute Engine** y **Cloud Build**, para que el entorno sea reproducible y no dependa de la memoria de nadie.
- **Tres entornos desde el primer día.** Desarrollo, preproducción y producción, cada uno con su propio pipeline de CI/CD.
- **Recuperar los datos.** Volví a poner en marcha la base de datos en **MongoDB Atlas**.
- **Reconstruir la configuración perdida.** Como no quedaba ningún `.env`, revisamos todo el código para deducir cada secreto y cada ajuste que necesitaba cada servicio, y corregimos los errores que fueron apareciendo.
- **Incorporar y dirigir al equipo.** Con la infraestructura lista, incorporé a un equipo de **4 desarrolladores** y los formé en el proyecto antes de que empezaran. Después marqué la dirección y organicé el trabajo en **Jira** para que la recuperación avanzara en pasos claros y medibles.

## El resultado

- **Semana 1:** infraestructura completa y CI/CD funcionando en desarrollo, preproducción y producción, montados por mí solo. Después incorporé al equipo y lo formé en el proyecto.
- **Semana 2:** base de datos recuperada y funcionando.
- **Semanas 3–4:** código revisado, errores corregidos y toda la configuración que faltaba reconstruida. La plataforma quedó **totalmente operativa**, con su nuevo dominio.
- Dirigí esta primera fase hasta que todo funcionó de principio a fin y después pasé a otro proyecto. El equipo continuó sobre esa base y siguió escalando el producto.
