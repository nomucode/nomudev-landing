---
title: Rebuilding a ticketing platform from zero infrastructure
lang: en
type: cloud
summary: Rebuilt a ticketing startup that had lost its entire infrastructure. Azure to GCP, 3 environments in 1 week, fully live in 4.
company: Confidential · Ticketing startup
engagement: Through Huming Music, as part of integrations between Lanzadera startups
year: 2025
role: Tech Lead · Cloud & DevOps
stack: [Google Cloud, Terraform, Cloud Run, GKE, Next.js, FastAPI, MongoDB Atlas, Vertex AI, LangChain, Blockchain]
highlights:
  - Recreated the whole infrastructure from scratch, migrating from Azure to Google Cloud
  - Built the infrastructure and CI/CD for 3 environments on my own in one week
  - Recovered the database and rebuilt the missing credentials and configuration
  - Onboarded, trained and led a team of 4 developers with Jira
metrics:
  - value: 1 week
    label: infrastructure + CI/CD in 3 environments, built solo
  - value: 4 weeks
    label: from nothing to fully operational
  - value: "4"
    label: developers led
diagram:
  caption: Rebuilt on Google Cloud with Terraform. The same infrastructure as code creates development, staging and production, each with its own CI/CD pipeline.
  layers:
    - label: Before
      nodes:
        - { label: Azure, sub: Infrastructure lost }
    - label: Infrastructure as code
      core: true
      nodes:
        - { label: Terraform, sub: Reproducible environments, accent: true }
    - label: Google Cloud
      nodes:
        - { label: Cloud Run }
        - { label: GKE }
        - { label: Compute Engine }
        - { label: Cloud Build, sub: CI/CD }
    - label: Environments
      nodes:
        - { label: Development }
        - { label: Staging }
        - { label: Production }
    - label: Product
      nodes:
        - { label: Next.js frontend }
        - { label: FastAPI backend }
        - { label: MongoDB Atlas, sub: Database recovered }
featured: false
order: 20
draft: false
---

## Context

A ticketing startup from Valencia, based at **Lanzadera**, the startup accelerator. I was working at Huming Music, another Lanzadera startup in the music industry, where I built integrations between several companies in the ecosystem. That is how I came in to solve this problem.

The product ran on a **Next.js** frontend, a **FastAPI** backend and **MongoDB**, with LLM features built on **Vertex AI** and **LangChain**, and a **blockchain**-based system.

## The challenge

The platform was down, and almost nothing around the code had survived. It had been hosted on **Azure**, and the whole infrastructure layer was gone: **credentials, `.env` files, the database and the CI/CD pipelines**. Everything had to be recreated from scratch, right down to moving the domain.

## The approach

- **Infrastructure first, on my own.** Before bringing the team in, I set up the foundation myself so they would land on a working environment instead of a blank page.
- **Infrastructure as code on Google Cloud.** I rebuilt the platform on **GCP** with **Terraform**, using **Cloud Run**, **GKE**, **Compute Engine** and **Cloud Build**, so the environment is reproducible instead of living in someone's head.
- **Three environments from day one.** Development, staging and production, each with its own CI/CD pipeline.
- **Recovering the data.** I brought the database back on **MongoDB Atlas**.
- **Reconstructing the missing configuration.** With no `.env` files left, we reviewed the whole codebase to work out every secret and setting each service needed, then fixed the bugs that came up along the way.
- **Onboarding and leading the team.** Once the infrastructure was ready, I brought in a team of **4 developers** and trained them on the project before they started. Then I defined the direction and organised the work in **Jira** so the recovery moved forward in clear, trackable steps.

## The result

- **Week 1:** full infrastructure and CI/CD running across development, staging and production, built by me on my own. The team was then onboarded and trained on the project.
- **Week 2:** database recovered and working.
- **Weeks 3–4:** code reviewed, bugs fixed and every missing configuration rebuilt. The platform was **fully operational**, with its new domain.
- I led this first phase until everything worked end to end, then moved on to another project. The team continued from that foundation and kept scaling the product.
