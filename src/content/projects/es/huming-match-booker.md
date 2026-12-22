---
title: Match Booker, un algoritmo que conecta artistas con salas
lang: es
type: ai
summary: Diseñé desde cero con el CEO un motor estadístico que conecta artistas con las salas adecuadas, con BI para seguir cada envío.
company: Huming Music
companyUrl: https://huming.pro
year: 2025
role: Lead Engineer · Diseño del algoritmo
stack: [Java, Spring Boot, Vertex AI, Soundcharts, Spotify API, Chartmetric, REST API, Business intelligence]
highlights:
  - Producto llevado de la idea a un sistema funcionando junto con el CEO
  - Un esbozo en papel convertido en un modelo estadístico de emparejamiento
  - Una API en Spring Boot para artistas, salas y agencias, por web, app o API directa
  - Una capa de BI para que el artista vea quién ha leído su propuesta y cómo responde
metrics:
  - value: "600"
    label: salas adheridas en la base
cover: ../../../assets/projects/huming-match-booker/match-booker.jpg
featured: true
order: 5
draft: false
---

## Contexto

[Huming](https://huming.pro) es una plataforma para la industria musical que reúne todo el negocio de un artista en un solo sitio. **Match Booker** es el módulo que ayuda a los artistas a conseguir conciertos: cruza el proyecto de un artista con las salas, festivales, promotoras y ayuntamientos con más probabilidades de contratarlo, y les hace llegar la propuesta.

## El reto

Conseguir conciertos dependía de a quién conocieras. Artistas y agencias pasaban horas enviando correos en frío a salas que muchas veces no encajaban, sin saber siquiera si alguien los leía. Y las salas recibían propuestas que no tenían nada que ver con su programación.

La idea era fácil de explicar y difícil de construir: **conectar artistas y salas entre sí, de forma automática y solo cuando tiene sentido para los dos.**

## Cómo lo abordé

- **De la idea al modelo.** Diseñé Match Booker desde cero junto con el CEO. Primero esbocé la lógica de emparejamiento en papel y después la trasladé a matemáticas y estadística reales antes de escribir una sola línea de código.
- **Datos de varias fuentes.** El algoritmo toma los datos del artista de **Soundcharts**, **Spotify** y **Chartmetric**, y los combina con una base de **600 salas** que han dado su **aprobación previa**, así que cada propuesta llega a alguien que de verdad quiere recibirla.
- **IA para que los emparejamientos sean reales.** Usé **Vertex AI** para contrastar cada coincidencia con los datos reales, de modo que los enlaces que propone el algoritmo reflejan cómo encajan de verdad el artista y la sala, y no solo lo que sugieren los números.
- **Una API, muchas puertas de entrada.** Construí el motor como una API en **Spring Boot** para que se pudiera usar como el negocio necesitara: con una petición directa a la API, desde la web o desde la app móvil, y tanto por un artista como por una sala o por una agencia que gestiona varios artistas.
- **Business intelligence para el artista.** Cada envío tiene seguimiento. El artista puede ver si una sala ha leído su propuesta, cuántas la han abierto y qué les parece, por ejemplo si el caché les resulta caro.

## El resultado

- Un motor de emparejamiento que pasó de una conversación con el CEO a un módulo en producción, trabajando sobre una base de **600 salas**.
- Los artistas dejan de escribir correos en frío: eligen a quién llegar por territorio, género, caché y tipo de organización, y el sistema encuentra las coincidencias.
- Un circuito de feedback que antes no existía: el artista ve cómo responde el mercado a sus propuestas y puede ajustarlas.
