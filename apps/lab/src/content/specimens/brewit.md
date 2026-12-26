---
specimenId: "SPEC-004"
title: "Brewit"
tagline: "Tell it how you want your coffee to taste and get a full recipe."
year: 2026
stack: ["React", "TypeScript"]
status: "in-lab"
demoType: "playable"
repoUrl: "https://github.com/zzaaid03/Brewit"
role: "Building the app and its brewing-recipe logic in React and TypeScript."
order: 4
---

Most brewing guides give you a method and you take the cup you get. With Brewit you start from the taste you want, and it works out the recipe.

## What you get

You choose the method, roast, process, your experience and the taste. Brewit returns the dose, ratio, water temperature, grind and a timed pour schedule with the grams for each pour. It also covers AeroPress and French press.

## How the recipe is calculated

There are no stored recipes. The engine starts from a base dose and ratio, adjusts them for roast, taste and process, and keeps the result inside a safe range for the method. For example, pour-overs stay between 88 and 97 °C. An AeroPress only holds 250 g of water, so a dose that is too big gets reduced, and the notes say so.

Origin changes no numbers. I had no values I could back up, so it only appears as a note.

## While you brew

A live timer shows which pour you're on and the total weight to pour to, because that's the number on your scale. It beeps at each step and keeps the screen awake.

If the cup came out sour, bitter, weak or dry, press one button and the recipe changes one setting at a time and lists what it changed. My first version checked the number you typed instead of the one the engine used, so it reported changes that never happened. That's fixed.

## What doesn't work yet

- The export creates a file for Bean Conqueror, but importing it there fails.
- Nothing is saved, so closing the tab loses your corrections.
