---
title: From a contacts list to a music-industry ERP
lang: en
type: erp
summary: Grew a vanilla-JS contacts list into a Next.js ERP for the music industry, with contracts, tours, user roles and integrations.
company: Huming Music
companyUrl: https://huming.pro
year: 2025
role: Tech Lead · Cloud & DevOps
stack: [Next.js, React, JavaScript, Spring Boot, Vertex AI, Google Cloud, CI/CD, Gmail API]
highlights:
  - Led a team of 4 (3 developers and a UX/UI designer) through the migration from vanilla JavaScript to Next.js
  - AI queries through Spring Boot and Vertex AI; deployed on Google Cloud with production, pre-production and test environments
  - Designed an integrations marketplace, starting with Gmail and Google
  - Roles for artists, agencies and promoters; contracts, calendar, projects, tours, public artist profiles and booking opportunities
cover: ../../../assets/projects/huming-erp/integrations.jpg
coverKind: website
metrics:
  - value: "-50%"
    label: less code after the migration to Next.js
diagram:
  caption: Almost all of the product lives in Next.js; Spring Boot services handle specific jobs such as AI queries with Vertex AI. It runs on Google Cloud with test, pre-production and production, and CI/CD between them.
  layers:
    - label: Users
      nodes:
        - { label: Artists }
        - { label: Agencies }
        - { label: Promoters }
    - label: Platform
      core: true
      nodes:
        - { label: Next.js ERP, sub: Contracts · Calendar · Projects · Tours, accent: true }
        - { label: Integrations marketplace, sub: Google · Gmail }
    - label: Services
      nodes:
        - { label: Spring Boot, sub: AI queries }
        - { label: Vertex AI }
    - label: Google Cloud
      nodes:
        - { label: Test }
        - { label: Pre-production }
        - { label: Production, sub: CI/CD between environments }
featured: false
order: 6
draft: false
---

## Context

[Huming](https://huming.pro) is a platform that brings the whole business of the music industry into one place: contacts, proposals, contracts, invoices, tours and campaigns. Today it serves artists, agencies and promoters.

## The challenge

When I took it over, the "ERP" was a **contacts list written in vanilla JavaScript**. It did one thing, and it was not built to grow: every new feature meant fighting the codebase instead of building on it.

The business needed much more. Artists, agencies and promoters each work differently, and all of them were juggling their contacts, gigs, contracts and email across separate tools.

## The approach

I joined as **tech lead** of a team of four: three developers and a UX/UI designer. I set the technical direction, split the work and wrote code alongside the team.

- **Grow it step by step.** Instead of a risky big-bang rewrite, I added features progressively while the product kept running, and **migrated the whole platform to Next.js** along the way.
- **Next.js at the core, Spring Boot where it fits.** Almost all of the product lives in Next.js. Alongside it, several backend services handle specific jobs, including **AI queries through Spring Boot and Vertex AI**.
- **Three environments on Google Cloud.** I deployed the platform on GCP with separate **production, pre-production and test** environments and CI/CD between them, so every change was tested before it reached users.
- **An integrations marketplace.** I designed a marketplace of integrations so the platform could connect to the tools people already use, starting with **Google and Gmail**: email lives next to the contacts and deals it belongs to.
- **One platform, several kinds of users.** I introduced user types for **artists, agencies and promoters**, each with the views and permissions its work needs.
- **The modules the industry runs on.** I built the **contracts**, **calendar**, **projects** and **tours** modules, the artist's **public web profile**, **roster sending** for agencies and **booking opportunities**.

## The result

- A contacts list became the foundation of a full ERP for the music industry.
- **Half the code** after the migration, in a modern Next.js codebase where new modules can be added without starting over.
- Safe releases: every change goes through test and pre-production on Google Cloud before production.
- Email, contracts, gigs and tours in one place, for every role in the industry.
