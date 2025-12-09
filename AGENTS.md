# Project TL: Travel Laboratory

## Project Overview

"Travel Laboratory" is an experimental web platform that treats travel as an engineering problem.
- **Concept**: "Open Source Your Journey" (Verifiable, Forkable, Debuggable).
- **Goal**: Visualize the "How" (Engineering) and "Result" (Data) of travel.

## Technical Architecture

- **Framework**: Next.js (Latest)
- **Styling**: Tailwind CSS + CSS Variables (Lab Aesthetic).
- **State Management**: Zustand (Map State).
- **Core Libraries**:
  - `mapbox-gl`: 3D Scrollytelling Map.
  - `d3` / `recharts`: Data Visualization.
  - `vitest`: Unit Testing.
  - `playwright`: E2E Testing.
- **Data**: JSON-based "Itinerary Schema".

## Design System (Lab Aesthetic)

- **Theme**: Dark Mode, Monospace Fonts, Grid Backgrounds.
- **Colors**: Defined in `globals.css` (e.g., `--lab-cyan`, `--lab-bg`).
- **Principles**: "Blueprint Style", High Information Density, Verifiability.

## Rules for Agents

1. **Design First**: Always respect the "Lab Aesthetic".
2. **Test Heavy**: Add unit tests for logic and E2E for critical flows (Map interactions).
3. **No Config Sprawl**: Avoid editing `tailwind.config.ts` if possible; use CSS variables.
4. **Localization**: Content is Japanese/English mix, but UI text should be English (Engineering style).
