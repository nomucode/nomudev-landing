---
title: A self-service portal for business mobile lines
lang: en
type: webapp
summary: Built a Next.js telecom portal where business clients manage their mobile lines, add-ons, restrictions, traffic and security audits.
company: Comunitelia
companyUrl: https://comunitelia.com
engagement: Through Infinity Apps, as CTO
year: 2026
role: CTO · Full-stack Developer
stack: [Next.js, React, Hexagonal architecture, SOAP API, Aire Networks, Telecom]
highlights:
  - A self-service portal to manage every mobile line of a company, grouped by tax ID
  - Clients order add-ons and apply restrictions to their lines themselves
  - Traffic, call records and security audits in one place
  - Built solo from scratch, with hexagonal architecture wrapping the Aire Networks SOAP API
cover: ../../../assets/projects/comunitelia-telecom-portal/comunitelia.jpg
coverKind: website
diagram:
  caption: Hexagonal architecture. The portal works with clear domain actions, and a SOAP adapter is the only part that talks to the operator, so the operator can change without touching the business logic.
  layers:
    - label: Clients
      nodes:
        - { label: 300 companies, sub: Lines grouped by CIF }
    - label: Interface
      nodes:
        - { label: Next.js portal, sub: Self-service, accent: true }
    - label: Domain
      core: true
      nodes:
        - { label: Lines & add-ons }
        - { label: Restrictions }
        - { label: Traffic & calls }
        - { label: Security audits }
    - label: Adapter
      nodes:
        - { label: SOAP adapter, sub: Domain actions → SOAP calls }
    - label: Operator
      nodes:
        - { label: Aire Networks, sub: SOAP API }
metrics:
  - value: "5,000+"
    label: mobile lines managed
  - value: "300"
    label: client companies
featured: true
order: 2
draft: false
---

## Context

[Comunitelia](https://comunitelia.com), part of the Citelia group, provides telecom and technology services to companies and public institutions: phone lines, connectivity, virtual switchboards and cybersecurity.

## The challenge

Business clients often have many mobile lines, sometimes spread across several companies of the same group. Every change, from adding data to blocking a service or checking what a line had consumed, went through Comunitelia's team. Slow for the client, and repetitive work for the team.

## The approach

Through Infinity Apps, where I was CTO, I built a **self-service telecom portal in Next.js**, **on my own and from scratch**:

- **Lines grouped by company.** Clients see and manage all their lines **by tax ID (CIF) and company**, so a group with several companies works from a single access.
- **Self-service operations.** From the portal they **order add-ons**, **apply restrictions** and manage the options of each line, without waiting for the team.
- **Visibility and control.** They can check **traffic**, **call records** and **security audits** for their lines, among other options.
- **Operating real lines.** To act on the mobile lines, the backend talks to the **SOAP API of Aire Networks**, the wholesale mobile operator behind the service. It was the hardest part: I used **hexagonal architecture** to wrap the SOAP API behind an adapter, so the portal works with clear domain actions instead of raw SOAP calls, and the operator can change without touching the business logic.

## The result

- **300 companies** manage **more than 5,000 mobile lines** from the portal: lines, add-ons and restrictions, any time.
- Traffic, calls and security audits are visible to the client, not only to the operator.
- Comunitelia's team stops handling routine changes by hand.
