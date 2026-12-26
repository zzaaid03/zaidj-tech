---
specimenId: "SPEC-005"
title: "wo2go"
tagline: "Pick a station and see everywhere you can reach without changing trains."
year: 2026
stack: ["Next.js", "TypeScript"]
status: "pending"
demoType: "static"
repoUrl: "https://github.com/zzaaid03/wo2go"
role: "Designing and building the route-search approach and the Next.js app around it."
order: 5
---

Most journey planners ask where you want to go. In wo2go you enter one station, and it lists every place you can reach from there without changing trains, sorted by travel time.

I built it because I have often stood on a platform with a Deutschlandticket and wondered where I could go.

The app looks at every departure in the next couple of hours and goes through each train's remaining stops. It groups them by station and shows the fastest option, how often it runs and which trains go there. You can filter by regional trains, major stations or high-speed trains.

The logic works and is tested, but the app is on hold. It needs live data from Deutsche Bahn's public transport API, which keeps failing.
