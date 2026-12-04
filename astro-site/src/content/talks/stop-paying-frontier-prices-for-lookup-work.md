---
title: "Stop Paying Frontier Prices for Lookup Work"
description: "How an open-source coding agent routes planning, building, review, and exploration to the cheapest model that clears each role's quality bar, with explicit, reversible routing and cost attribution per task, role, and model."
date: 2026-12-05
location: "Chennai, India"
venue: "Hexaware Technologies, Siruseri"
event: "SREday Chennai 2026 Q4"
eventLink: "https://sreday.com/2026-chennai-q4/"
slides: "/talks/stop-paying-frontier-prices-for-lookup-work.html"
categories: [AI, FinOps, LLM, DevOps, SRE, Platform Engineering, Open Source, Cloud Cost]
---

AI workloads have landed on the plates of the same teams that already manage compute, storage and network spend. The default setup — one frontier model for every task — makes a file lookup cost the same as an architecture decision. The invoice grows, but nothing on it says which task actually needed the big model.

This talk makes inference spend legible using Kimchi, an open-source coding agent I use daily. Planning, building, review, and exploration each go to the cheapest model that clears the role's quality bar. Routing is explicit, logged, and reversible, with cost attributed per task, per role, and per model from the first day.

We spend equal time on the failure modes: where cheap models cost more in rework than they save, how fallbacks behave when a provider fails, and where the big model still wins. Kimchi's published measurements put proper routing savings at 40–60% compared with a single reasoning model — and the wiring lets you prove or disprove the savings on your own numbers.
