---
specimenId: "SPEC-002"
title: "Uni-Plan"
tagline: "Checks a semester for timetable clashes and GPA impact before you register."
year: 2026
stack: ["React", "Express", "TypeScript"]
status: "shipped"
demoType: "playable"
repoUrl: "https://github.com/zzaaid03/Uni-Plan"
role: "Built the scheduling engine, conflict-detection logic, and GPA prediction, plus the full React/Express app."
order: 2
---

Before you register for a semester you need to know two things: whether the timetable works, and what it will do to your GPA. Uni-Plan checks both.

You enter your courses with credits, grade, day and time. It compares every pair of courses on the same day and shows which ones overlap. It also calculates your credit-weighted GPA, so you can add an elective and see the effect before you decide.

The app is small. It has a React and TypeScript frontend and an Express API with two endpoints, one for conflicts and one for GPA.

The demo above runs the same conflict and GPA functions as the app, ported to the browser.
