---
title: Re-architecting a superyacht Alarm Monitoring System
lang: en
type: architecture
summary: Re-architected a monolithic yacht alarm system with DDD and hexagonal architecture. New vessels in 3 days instead of 2 weeks.
company: E-Tech Yachting
companyUrl: https://www.etechyachting.com/
engagement: External consultant via Infinity Apps
year: 2024
role: Software Architect · Migration Lead
stack: [Python, FastAPI, Vue.js, Tailwind CSS, DDD, Hexagonal architecture]
highlights:
  - Designed the migration from a monolith to DDD and hexagonal architecture
  - Coordinated the development team through the migration
  - Moved the in-house Sass design library to Tailwind CSS
  - Cut the onboarding curve for new developers
metrics:
  - value: 2 wk → 3 days
    label: to adapt the AMS to a new yacht
  - value: "-60%"
    label: code
cover: ../../../assets/projects/etech-yachting-ams/bluewave-ams.jpg
featured: false
order: 10
draft: false
---

## Context

[E-Tech Yachting](https://www.etechyachting.com/) builds electrical and electronic systems for superyachts, including its own **Alarm Monitoring System (AMS)**: the software that monitors the vessel's systems and raises alarms. No two yachts are the same — different equipment, layouts and alarm points — so every installation needs its own configuration and interface.

## The challenge

The AMS was a monolith with no defined architecture and no design patterns. Business logic and interface were tangled together, and the UI relied on an in-house Sass design library that was poorly implemented and hard to extend.

The cost showed up with every new yacht: adapting the AMS and its interface took **around two weeks** of manual work, copying and tweaking code and styles by hand. The learning curve was steep and very specific to this codebase, so bringing new developers in was slow and teams struggled to work on it together.

## The approach

- **Audit first.** I analysed the monolith to map its responsibilities, its duplication and where everything was coupled.
- **Domain-Driven Design.** I modelled the AMS around its real domain — vessels, systems, alarm points — so the code speaks the same language as the business and the shared behaviour of every installation lives in one place.
- **Hexagonal architecture.** I designed the migration to a **Python FastAPI** backend with the domain at the core and adapters at the edges, and a separate **Vue.js** frontend talking to it through an API. What changes from one yacht to another plugs in through well-defined ports, so a new vessel becomes configuration and extension, not a fork of the code.
- **A design system that scales.** The in-house Sass library was migrated to **Tailwind CSS**, turning one-off styles into a consistent, reusable foundation for every vessel's interface.
- **Leading the team through it.** I coordinated the migration with the development team, setting the conventions and boundaries everyone works within.

## The result

- **From two weeks to three days** to adapt the AMS and its interface to a new yacht.
- **60% less code**, with the duplication gone.
- A codebase with clear boundaries and a shared language: development teams can work in parallel, and new developers get productive far sooner.
