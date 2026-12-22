---
title: Una plataforma de anotación para entrenar IA médica con los médicos dentro
lang: es
type: ai
summary: Convertí una herramienta de anotación mínima en una plataforma donde los médicos anotan imágenes oncológicas y la IA aprende de ellas.
company: Confidencial · IA sanitaria
engagement: A través de Infinity Apps, como CTO
year: 2026
role: CTO · Ingeniero principal
stack: [Vue.js, FastAPI, Python, LangChain, Data pipelines, Machine learning]
highlights:
  - "Diseño de todo el flujo de trabajo para médicos: tareas, revisiones y cierre de stages"
  - Asignación de trabajo y exportaciones automáticas, previsión de carga y herramientas de compensación para anotadores
  - Pipelines que entregan los golden datasets para entrenar algoritmos completos
  - El ciclo de anotación y revisión ganó un 500 % de eficiencia
metrics:
  - value: "+500%"
    label: de eficiencia en el ciclo de anotación y revisión
diagram:
  caption: De la anotación al dato validado. Los médicos trabajan en la plataforma, el backend automatiza el flujo y los pipelines entregan los golden datasets al equipo de IA.
  layers:
    - label: Usuarios
      nodes:
        - { label: Médicos, sub: Acceso y tareas propias }
        - { label: Anotadores }
    - label: Interfaz
      nodes:
        - { label: Plataforma Vue.js, sub: Tareas · Revisión · Stages, accent: true }
    - label: Backend · FastAPI
      core: true
      nodes:
        - { label: Asignación automática }
        - { label: Exportaciones automáticas }
        - { label: Previsión de carga }
        - { label: Compensación de anotadores }
    - label: IA
      nodes:
        - { label: Modelos de IA propios, sub: LangChain }
    - label: Entrega
      nodes:
        - { label: Pipelines de golden datasets }
        - { label: Equipo de IA, sub: Entrena algoritmos completos }
featured: true
order: 3
draft: false
---

## Contexto

Una empresa del sector salud desarrolla modelos de IA que ayudan a analizar **imágenes oncológicas**. Para entrenarlos, el equipo necesita imágenes anotadas por médicos, revisadas y aprobadas antes de poder usarse como datos de entrenamiento.

Trabajé en ella a través de Infinity Apps, donde era **CTO**: dirigí al equipo y desarrollé yo la mayor parte de la plataforma.

## El reto

Cuando empezamos, la herramienta de anotación era **muy sencilla**: daba para marcar una imagen para el entrenamiento, y poco más. Estaba pensada para el equipo de desarrollo, no para los médicos.

Anotar imágenes médicas es un trabajo lento y especializado. Sin un flujo de trabajo propio no había forma de saber quién anotaba qué, qué estaba revisado ni cuándo un lote de datos estaba listo para entrenar. Asignar el trabajo y exportar los resultados se hacía a mano.

## Cómo lo abordé

- **Una plataforma para médicos.** Adapté la herramienta para que los médicos pudieran entrar y trabajar en ella directamente, con su propio acceso y sus propias tareas.
- **El flujo de trabajo, de principio a fin.** Diseñé todo el flujo: los médicos **gestionan sus tareas**, **revisan** anotaciones y **cierran stages**, de forma que cada imagen pasa de la anotación al dato validado con un responsable claro en cada paso.
- **Automatizar donde se iba el tiempo.** La **asignación de trabajo** y las **exportaciones** pasaron a ser automáticas, y añadí **previsión de carga** y **herramientas de compensación para anotadores**, para que el equipo de operaciones dejara de llevarlo todo a mano.
- **Pipelines para el equipo de IA.** Desarrollé los **pipelines que entregan los golden datasets**, para que el equipo de desarrollo los descargue y **entrene algoritmos completos** con datos validados, sin exportaciones manuales.
- **Stack.** Frontend en **Vue.js** y backend en **FastAPI**, conectados a los **modelos de IA propios** de la empresa, construidos con **LangChain**, entre otras herramientas.

## El resultado

- Todo el ciclo de anotación y revisión ganó un **500 % de eficiencia**, con la asignación y las exportaciones funcionando solas.
- Cada anotación pasa por revisión antes de llegar al entrenamiento, así que los datasets con los que aprenden los modelos son trazables y están validados.
- El equipo de IA obtiene los golden datasets cuando los necesita, en lugar de montarlos a mano.
