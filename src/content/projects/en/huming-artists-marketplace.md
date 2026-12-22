---
title: A marketplace to book artists with no middlemen
lang: en
type: webapp
summary: Rebuilt a basic Laravel prototype as a Next.js marketplace where promoters book artists directly, with bookings landing in the ERP.
company: Huming Music
companyUrl: https://huming.pro
year: 2025
role: Tech Lead · Full-stack Developer
stack: [Next.js, React, Firebase, MongoDB, SendGrid, Google Cloud, SEO]
highlights:
  - Migrated a basic PHP/Laravel version to Next.js and built the new UX/UI design end to end
  - Bookings made on the marketplace reach the artist in the ERP to accept or decline
  - An automated public web page with specialised SEO for every artist
  - Artists won 30% more gigs in the first three months, rising to 40%
cover: ../../../assets/projects/huming-marketplace/marketplace.jpg
metrics:
  - value: "+40%"
    label: more gigs for artists (+30% in the first three months)
  - value: "24"
    label: artists with a public dossier
featured: false
order: 7
draft: false
links:
  live: https://artists.huming.pro
---

## Context

[Huming](https://huming.pro), named one of the 50 most innovative Spanish startups of 2026 by *Emprendedores* magazine, runs the business side of the music industry: contacts, contracts, calendars and tours for artists, agencies and promoters. Every artist on the platform, or their agency or promoter, already manages their work in the Huming ERP.

That data was the missing piece for the other side of the market: someone looking for an artist for their venue, festival or event.

## The challenge

There was a **very basic marketplace written in PHP with Laravel**. It could not grow with the product, it did not talk to the rest of Huming, and booking an artist still meant emails and phone calls with no record in the ERP.

## The approach

As **tech lead** of the same team of four (three developers and a UX/UI designer), I took over the marketplace and moved it to Next.js.

- **A new product, built end to end.** Our UX/UI designer redesigned the whole prototype. I built it, made it work and took it to production.
- **Real data, not a catalogue.** Every artist profile comes from data the artists and their teams complete in the Huming ERP: genre, city, fee and availability. There is no AI in this part: what you see is what the artist published.
- **Booking that closes the loop.** A promoter books through the marketplace, and the request shows up for the artist in the ERP as an **opportunity to accept or decline**. Email notifications go out through **SendGrid**.
- **Connected to the rest of Huming.** I wired the marketplace into Huming's other tools and apps, so contacts, opportunities and contracts stay in one place.
- **A public web page for every artist.** Each artist gets a generated public page with **specialised, automated SEO**, so they can be found on Google without building their own site.
- **Next.js on Google Cloud.** The whole stack is Next.js, deployed on GCP. The marketplace started on **Firebase** and was later migrated to **MongoDB**.

## The result

- **Artists won 30% more gigs in the first three months**, and the increase grew to **40%** as the marketplace strengthened communication and the sales channels for each gig.
- Bookings arrive where artists already work: straight into the ERP.
- 24 artists with a public dossier and their own SEO-ready page.
