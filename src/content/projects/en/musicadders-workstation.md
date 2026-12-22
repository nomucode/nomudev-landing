---
title: Catalogue migration in one hour instead of a week
lang: en
type: webapp
summary: Built the new Next.js Workstation for a music distributor, with a catalogue importer that cut migrations from 3–7 days to one hour.
company: Musicadders
companyUrl: https://www.musicadders.com
engagement: Through Huming Music
year: 2025
role: Frontend Lead · Frontend infrastructure on Azure
stack: [Next.js, React, Spotify Web API, Azure, REST APIs]
highlights:
  - A new Next.js frontend layer, Workstation, replacing the distributor's old frontend
  - A catalogue importer that finds an artist on Spotify and brings over the whole catalogue
  - A song registration app for releases, inside the same Workstation
  - Catalogue migrations from 3–7 days of work to about one hour
cover: ../../../assets/projects/musicadders/landing.jpg
coverKind: website
metrics:
  - value: "1 h"
    label: to migrate an artist's catalogue, down from 3–7 days
  - value: "50+"
    label: labels migrated
  - value: "500+"
    label: different artists imported
featured: true
order: 4
draft: false
links:
  live: https://www.musicadders.com
---

## Context

[Musicadders](https://www.musicadders.com) is a music distributor and aggregator: it delivers artists' and labels' music to Spotify, Apple Music, TikTok and hundreds of other stores. Its clients work in **Workstation**, the platform where they manage their releases, royalties and analytics.

I worked on it through Huming Music, as part of the collaboration between both companies.

## The challenge

Workstation's frontend needed replacing, and one task stood out: **bringing a new label or artist over from another distributor**. Every song had to be registered again with its audio, ISRC codes and metadata, under the right names. Migrating one catalogue took **3 to 7 days of manual work**.

## The approach

As **frontend lead**, I built the **new Workstation in Next.js**, a frontend layer that replaced the old one, and I was in charge of the **frontend infrastructure on Azure**. The backend was Musicadders' own **.NET** API, maintained by another team, so I worked against their contracts.

Inside Workstation I built two apps:

- **Catalogue importer.** Search for an artist through the **Spotify API** and import the whole catalogue in one go. A third-party application downloads the audio, the ISRC codes and the rest of the data needed to register each song under the right names.
- **Song registration.** The app to register songs and releases for distribution, in the same place.

## The result

- Migrating a catalogue went from **3–7 days of work to about one hour**.
- **More than 50 labels** and **more than 500 different artists** have been migrated with the importer.
- A modern Next.js frontend that Musicadders can keep growing on.
