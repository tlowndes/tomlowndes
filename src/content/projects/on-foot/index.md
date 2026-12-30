---
title: "On Foot"
description: "A slow letter service. A red post box called Walter carries your message across a map at three miles an hour, and nobody can read it until he arrives."
date: "Dec 30 2026"
---

![Walter, the red post box character, with a letter in his mouth, a blue scarf and a walking stick](../../../assets/on-foot-walter.png)

*Walter, the character.*

**Role:** Designer, solo

**Platform:** Website, mobile first, single-page test build

## The problem

Messaging apps sell speed. On Foot makes the wait the point. The hard part is keeping the wait enjoyable rather than a chore, without tricking the person waiting.

## My approach

- **Walter can't be hurried.** No express, no skip, no early peek. If you could speed him up, the idea would stop meaning anything. Every other decision follows from that.
- **Position comes from the clock.** Walter isn't tracked live. His place is worked out from the time since he set off, counting only walking hours (8am to 6pm UK time), so opening the page at any moment shows the right place. Clock changes are handled, and a test checks a walk across the March change.
- **Sandwiches make him later, not faster.** Each person can send one a day. He stops for 15 minutes to eat it. Kindness has a cost: a quarter of an hour, not a free boost.
- **Walter's voice is short and slightly proud.** He notices weather, walls, hedges and dogs, and never reads the letter. Dispatches come from a written list of around 60 lines rather than being generated on the fly, so the voice stays right.
- **What didn't work at first.** In the first build, Walter was redrawn by hand rather than from the design's own artwork, so he didn't match the design. The later build uses the design's artwork, and the screens were checked side by side.

![Follow page with a map of Walter's route from Cannock towards Buxton, miles down and to go, and dated dispatches](../../../assets/on-foot-following.png)

*Following your letter on the map.*

## The result

A test site, checked in headless Chrome, covering writing, the preview, sending, following Walter, the knock, opening with a postmark, and writing back.

## What it doesn't do yet

- The letter isn't sealed. The text sits in the page, so it can be read in the code. A server has to hold it until arrival.
- Routes are estimates (straight-line distance x 1.2), and the map is a sketch without OpenStreetMap tiles.
- Only 12 towns, with rough coordinates.

## What I'd do next

Put the letter behind a server so it's properly sealed, then swap the estimates for a real walking route.
