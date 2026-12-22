---
title: An annotation platform to train medical AI with doctors in the loop
lang: en
type: ai
summary: Turned a bare-bones annotation tool into a platform where doctors annotate oncology images and the AI team trains on validated data.
company: Confidential · Healthcare AI
engagement: Through Infinity Apps, as CTO
year: 2026
role: CTO · Lead Engineer
stack: [Vue.js, FastAPI, Python, LangChain, Data pipelines, Machine learning]
highlights:
  - "Designed the whole workflow for doctors: tasks, reviews and closing stages"
  - Automatic work assignment and exports, workload forecasting and compensation tools for annotators
  - Pipelines that deliver golden datasets to train complete algorithms
  - The annotation and review cycle became 500% more efficient
metrics:
  - value: "+500%"
    label: efficiency in the annotation and review cycle
diagram:
  caption: From annotation to validated data. Doctors work in the platform, the backend automates the workflow, and pipelines deliver golden datasets to the AI team.
  layers:
    - label: Users
      nodes:
        - { label: Doctors, sub: Own access and tasks }
        - { label: Annotators }
    - label: Interface
      nodes:
        - { label: Vue.js platform, sub: Tasks · Review · Stages, accent: true }
    - label: Backend · FastAPI
      core: true
      nodes:
        - { label: Automatic assignment }
        - { label: Automatic exports }
        - { label: Workload forecasting }
        - { label: Annotator compensation }
    - label: AI
      nodes:
        - { label: In-house AI models, sub: LangChain }
    - label: Delivery
      nodes:
        - { label: Golden dataset pipelines }
        - { label: AI team, sub: Trains complete algorithms }
featured: true
order: 3
draft: false
---

## Context

A company in the healthcare sector builds AI models that help analyse **oncology images**. To train those models, the team needs images annotated by doctors, reviewed and approved before they can be used as training data.

I worked on it through Infinity Apps, where I was **CTO**: I led the team and built most of the platform myself.

## The challenge

When we started, the annotation tool was **extremely simple**: enough to mark up an image for training, and little else. It was built for the development team, not for doctors.

Annotating medical images is slow, specialised work. Without a proper workflow there was no way to know who was annotating what, what had been reviewed, or when a batch of data was ready to train on. Assigning work and exporting the results were manual.

## The approach

- **A platform for doctors.** I adapted the tool so doctors could log in and work on it directly, with their own access and their own tasks.
- **The workflow, end to end.** I designed the whole flow: doctors **manage their tasks**, **review** annotations and **close stages**, so every image moves from annotation to validated data with a clear owner at each step.
- **Automation where the time went.** **Work assignment** and **exports** became automatic, and I added **workload forecasting** and **compensation tools for annotators**, so the operations team no longer had to track it all by hand.
- **Pipelines for the AI team.** I built the **pipelines that deliver the golden datasets**, so the development team can download them and **train complete algorithms** on validated data, without manual exports.
- **Stack.** A **Vue.js** frontend and a **FastAPI** backend, connected to the company's **in-house AI models**, built with **LangChain** among other tools.

## The result

- The whole annotation and review cycle became **500% more efficient**, with assignment and exports running on their own.
- Every annotation goes through review before it reaches training, so the datasets the models learn from are traceable and validated.
- The AI team gets golden datasets on demand, instead of assembling them by hand.
