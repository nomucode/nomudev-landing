---
title: Un marketplace para contratar artistas sin intermediarios
lang: es
type: webapp
summary: Rehíce un prototipo básico en Laravel como un marketplace en Next.js donde los promotores contratan artistas y la reserva llega al ERP.
company: Huming Music
companyUrl: https://huming.pro
year: 2025
role: Tech Lead · Desarrollador full-stack
stack: [Next.js, React, Firebase, MongoDB, SendGrid, Google Cloud, SEO]
highlights:
  - Migración de una versión básica en PHP/Laravel a Next.js y desarrollo completo del nuevo diseño UX/UI
  - Las reservas hechas en el marketplace llegan al artista en el ERP para aceptarlas o declinarlas
  - Una web pública automatizada y con SEO especializado para cada artista
  - Los artistas consiguieron un 30 % más de bolos en los tres primeros meses, y después un 40 %
cover: ../../../assets/projects/huming-marketplace/marketplace.jpg
metrics:
  - value: "+40%"
    label: más bolos para los artistas (+30 % en los tres primeros meses)
  - value: "24"
    label: artistas con dosier público
featured: false
order: 7
draft: false
links:
  live: https://artists.huming.pro
---

## Contexto

[Huming](https://huming.pro), elegida por la revista *Emprendedores* entre las 50 startups españolas más innovadoras de 2026, gestiona la parte de negocio de la industria musical: contactos, contratos, agendas y giras para artistas, agencias y promotores. Todos los artistas de la plataforma, o sus agencias o promotores, ya llevan su trabajo en el ERP de Huming.

Esos datos eran la pieza que faltaba para el otro lado del mercado: quien busca un artista para su sala, su festival o su evento.

## El reto

Existía un **marketplace muy básico escrito en PHP con Laravel**. No podía crecer con el producto, no se comunicaba con el resto de Huming y contratar a un artista seguía suponiendo correos y llamadas sin ningún registro en el ERP.

## Cómo lo abordé

Como **tech lead** del mismo equipo de cuatro personas (tres desarrolladores y un diseñador UX/UI), me hice cargo del marketplace y lo llevé a Next.js.

- **Un producto nuevo, de principio a fin.** Nuestro diseñador UX/UI rehízo todo el prototipo. Yo lo desarrollé, lo hice funcionar y lo llevé a producción.
- **Datos reales, no un catálogo.** Cada perfil de artista sale de los datos que los artistas y sus equipos completan en el ERP de Huming: género, ciudad, caché y disponibilidad. Esta parte no usa IA: lo que se ve es lo que el artista ha publicado.
- **Una reserva que cierra el círculo.** El promotor reserva desde el marketplace y la petición le aparece al artista en el ERP como una **oportunidad que puede aceptar o declinar**. Los avisos por correo salen a través de **SendGrid**.
- **Conectado con el resto de Huming.** Integré el marketplace con las demás herramientas y apps de Huming, para que contactos, oportunidades y contratos estén en un solo sitio.
- **Una web pública para cada artista.** Cada artista tiene una página pública generada con **SEO especializado y automatizado**, para que le encuentren en Google sin tener que montarse su propia web.
- **Next.js en Google Cloud.** Todo el stack es Next.js, desplegado en GCP. El marketplace empezó con **Firebase** y más adelante se migró a **MongoDB**.

## El resultado

- **Los artistas consiguieron un 30 % más de bolos en los tres primeros meses**, y el aumento llegó al **40 %** porque el marketplace reforzaba la comunicación y los canales de venta de cada bolo.
- Las reservas llegan donde los artistas ya trabajan: directamente al ERP.
- 24 artistas con dosier público y su propia página preparada para SEO.
