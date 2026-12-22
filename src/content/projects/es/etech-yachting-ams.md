---
title: Rediseño de la arquitectura de un sistema de alarmas para superyates
lang: es
type: architecture
summary: Rediseñé con DDD y arquitectura hexagonal un sistema de alarmas monolítico. Cada yate nuevo, en 3 días en lugar de 2 semanas.
company: E-Tech Yachting
companyUrl: https://www.etechyachting.com/
engagement: Consultor externo a través de Infinity Apps
year: 2024
role: Arquitecto de software · Líder de la migración
stack: [Python, FastAPI, Vue.js, Tailwind CSS, DDD, Arquitectura hexagonal]
highlights:
  - Diseño de la migración de un monolito a DDD y arquitectura hexagonal
  - Coordinación del equipo de desarrollo durante la migración
  - Migración de la librería de diseño propia en Sass a Tailwind CSS
  - Curva de aprendizaje mucho menor para los desarrolladores nuevos
metrics:
  - value: 2 sem → 3 días
    label: para adaptar el AMS a un yate nuevo
  - value: "-60%"
    label: de código
cover: ../../../assets/projects/etech-yachting-ams/bluewave-ams.jpg
featured: false
order: 10
draft: false
---

## Contexto

[E-Tech Yachting](https://www.etechyachting.com/) desarrolla sistemas eléctricos y electrónicos para superyates, entre ellos su propio **sistema de monitorización de alarmas (AMS)**: el software que supervisa los sistemas del barco y avisa cuando algo falla. No hay dos yates iguales (cambian los equipos, la distribución y los puntos de alarma), así que cada instalación necesita su propia configuración e interfaz.

## El reto

El AMS era un monolito sin una arquitectura definida ni patrones de diseño. La lógica de negocio y la interfaz estaban mezcladas, y la interfaz dependía de una librería de diseño propia en Sass mal implementada y difícil de ampliar.

El coste aparecía con cada yate nuevo: adaptar el AMS y su interfaz llevaba **unas dos semanas** de trabajo manual, copiando y retocando a mano código y estilos. La curva de aprendizaje era muy elevada y muy específica de este código, así que incorporar desarrolladores nuevos era lento y a los equipos les costaba trabajar juntos.

## Cómo lo abordé

- **Primero, analizar.** Estudié el monolito para identificar sus responsabilidades, el código duplicado y los puntos de acoplamiento.
- **Domain-Driven Design.** Modelé el AMS en torno a su dominio real (barcos, sistemas, puntos de alarma), de modo que el código habla el mismo idioma que el negocio y el comportamiento común de todas las instalaciones está en un único sitio.
- **Arquitectura hexagonal.** Diseñé la migración a un backend en **Python FastAPI** con el dominio en el centro y los adaptadores en los bordes, y un frontend en **Vue.js** independiente que se comunica con él mediante una API. Lo que cambia de un yate a otro se conecta a través de puertos bien definidos, así que un barco nuevo pasa a ser configuración y extensión, no una copia del código.
- **Un sistema de diseño que escala.** Migramos la librería Sass propia a **Tailwind CSS**, y los estilos sueltos pasaron a ser una base coherente y reutilizable para la interfaz de cada barco.
- **Guiar al equipo.** Coordiné la migración con el equipo de desarrollo y fijé las convenciones y los límites dentro de los que trabaja todo el mundo.

## El resultado

- **De dos semanas a tres días** para adaptar el AMS y su interfaz a un yate nuevo.
- **Un 60 % menos de código**, sin la duplicación.
- Un código con límites claros y un lenguaje común: los equipos de desarrollo trabajan en paralelo y los desarrolladores nuevos son productivos mucho antes.
