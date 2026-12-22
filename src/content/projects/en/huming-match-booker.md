---
title: Match Booker — an algorithm that matches artists with venues
lang: en
type: ai
summary: Designed from zero with the CEO, a statistical engine that matches artists with the right venues, with BI to track every pitch.
company: Huming Music
companyUrl: https://huming.pro
year: 2025
role: Lead Engineer · Algorithm design
stack: [Java, Spring Boot, Vertex AI, Soundcharts, Spotify API, Chartmetric, REST API, Business intelligence]
highlights:
  - Took the product from idea to working system together with the CEO
  - Turned a paper sketch into a statistical matching model
  - One Spring Boot API for artists, venues and agencies, via web, mobile or direct API
  - A BI layer so artists see who read their pitch and how venues responded
metrics:
  - value: "600"
    label: opted-in venues in the base
cover: ../../../assets/projects/huming-match-booker/match-booker.jpg
featured: true
order: 5
draft: false
---

## Context

[Huming](https://huming.pro) is a platform for the music industry that brings an artist's whole business into one place. **Match Booker** is the module that helps artists get gigs: it matches an artist's project with the venues, festivals, promoters and town halls most likely to book them, and sends them the proposal.

## The challenge

Getting concerts depended on who you knew. Artists and agencies spent hours sending cold emails to venues that often weren't a fit, with no way of knowing whether anyone had even read them. Venues, on the other side, received pitches that had nothing to do with their programming.

The idea was simple to state and hard to build: **connect artists and venues with each other, automatically, and only when it makes sense for both.**

## The approach

- **From idea to model.** I designed Match Booker from scratch together with the CEO. I sketched the matching logic on paper first, then translated it into real mathematics and statistics before writing a line of code.
- **Data from several sources.** The algorithm pulls artist data from **Soundcharts**, **Spotify** and **Chartmetric**, and combines it with a database of **600 venues** that have **opted in** beforehand, so every proposal goes to someone who actually wants to receive it.
- **AI to keep matches grounded.** I used **Vertex AI** to cross-check each match against the real data, so the links the algorithm proposes reflect how the artist and the venue actually fit, not just what the numbers suggest.
- **One API, many ways in.** I built the engine as a **Spring Boot** API so it could be used however the business needed: a direct API request, the web app or the mobile app, and by an artist, a venue or an agency managing several artists.
- **Business intelligence for artists.** Every pitch is tracked. Artists can monitor whether a venue has read their proposal, how many have opened it and what they think of it, for example whether the fee looks too high.

## The result

- A matching engine that went from a conversation with the CEO to a module in production, working over a base of **600 venues**.
- Artists stop writing cold emails: they choose who to reach by territory, genre, fee and type of organisation, and the system finds the matches.
- A feedback loop that did not exist before: artists can see how the market responds to their proposals and adjust.
