---
title: Migrar un catálogo en una hora en lugar de una semana
lang: es
type: webapp
summary: Desarrollé la nueva Workstation en Next.js de una distribuidora, con un importador que bajó las migraciones de 3–7 días a una hora.
company: Musicadders
companyUrl: https://www.musicadders.com
engagement: A través de Huming Music
year: 2025
role: Frontend Lead · Infraestructura frontend en Azure
stack: [Next.js, React, Spotify Web API, Azure, REST APIs]
highlights:
  - Una nueva capa frontend en Next.js, Workstation, que sustituye al frontend antiguo de la distribuidora
  - Un importador que busca a un artista en Spotify y trae todo su catálogo
  - Una app de registro de canciones para los lanzamientos, dentro de la misma Workstation
  - Migraciones de catálogo de 3–7 días de trabajo a una hora
cover: ../../../assets/projects/musicadders/landing.jpg
coverKind: website
metrics:
  - value: "1 h"
    label: para migrar el catálogo de un artista, antes 3–7 días
  - value: "50+"
    label: sellos migrados
  - value: "500+"
    label: artistas distintos importados
featured: true
order: 4
draft: false
links:
  live: https://www.musicadders.com
---

## Contexto

[Musicadders](https://www.musicadders.com) es una distribuidora y agregadora musical: lleva la música de artistas y sellos a Spotify, Apple Music, TikTok y cientos de tiendas más. Sus clientes trabajan en **Workstation**, la plataforma donde gestionan sus lanzamientos, su facturación y sus analíticas.

Trabajé en ella a través de Huming Music, dentro de la colaboración entre las dos empresas.

## El reto

Había que sustituir el frontend de Workstation, y una tarea destacaba sobre las demás: **traer a un sello o a un artista nuevo desde otra distribuidora**. Cada canción había que registrarla de nuevo con su audio, sus códigos ISRC y sus metadatos, a los nombres correctos. Migrar un catálogo costaba **de 3 a 7 días de trabajo manual**.

## Cómo lo abordé

Como **frontend lead**, desarrollé la **nueva Workstation en Next.js**, una capa frontend que sustituyó a la antigua, y me encargué de la **infraestructura del frontend en Azure**. El backend era la API propia de Musicadders en **.NET**, que mantenía otro equipo, así que trabajé sobre sus contratos.

Dentro de Workstation desarrollé dos apps:

- **Importador de catálogo.** Se busca a un artista a través de la **API de Spotify** y se importa todo su catálogo de una vez. Una aplicación de terceros descarga los audios, los códigos ISRC y el resto de datos necesarios para registrar cada canción a los nombres que corresponden.
- **Registro de canciones.** La app para registrar canciones y lanzamientos para su distribución, en el mismo sitio.

## El resultado

- Migrar un catálogo pasó de **3–7 días de trabajo a una hora**.
- Con el importador se han migrado **más de 50 sellos** y **más de 500 artistas distintos**.
- Un frontend moderno en Next.js sobre el que Musicadders puede seguir creciendo.
