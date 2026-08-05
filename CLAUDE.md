# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A single-file canvas drawing toy with kaleidoscope-style symmetry and a slow ambient fade effect. Plain HTML/CSS/JS, no dependencies or build step.

## Running

Open `index.html` directly in a browser.

## Architecture

Everything lives in `index.html`, logic in one IIFE at the bottom.

- **Canvas loop**: a `requestAnimationFrame` loop (`fadeStep`) continuously paints a near-transparent rectangle over the canvas to slowly fade prior strokes ("living painting" effect), independent of drawing input.
- **Symmetry**: `drawAtSymmetry(fn)` calls the active paint function once per symmetry step (rotated around canvas center via `rotatePoint`), plus a mirrored pass when symmetry > 1, to produce the kaleidoscope effect.
- **Draw modes**: `paintTrail`, `paintSpray`, `paintRibbon` are the three brush behaviors, selected via `mode` and dispatched from `handleMove`.
- **Input**: unified mouse/touch handling via `getPos(e)`; no persistence — "Save PNG" exports the current canvas via `toDataURL`.
