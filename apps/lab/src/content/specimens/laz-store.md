---
specimenId: "SPEC-003"
title: "LAZ Store"
tagline: "An Android app for the Tesla aftermarket parts shop I ran in Jordan."
year: 2026
stack: ["Kotlin", "Jetpack Compose", "Firebase", "AI"]
status: "shipped"
demoType: "recreation"
repoUrl: "https://github.com/zzaaid03/laz-store"
role: "Built the Android app in Kotlin/Jetpack Compose and integrated the AI parts-identification flow."
order: 3
---

LAZ was my online car parts business in Jordan. This app is the shop as software, with separate screens for customers, employees and admins.

A customer can photograph a part they can't name. The app sends the photo to Claude or GPT-4 through OpenRouter and shows likely matches, compatibility and prices. The customer can then ask follow-up questions in a chat.

If someone asked for a part I didn't stock, the chat created a possible order on my admin screen with their photos attached. I could price it, find it, and see what to stock next.

The app also covers inventory, orders, returns and sales analytics. The cart syncs across devices through Firebase, and everything works in Arabic and English.

It's a native Android app, so it can't run in a browser. The demo above is a React version of the part identification screens, rebuilt from the original app.
