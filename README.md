# Children's science education

A simulation game where kids build Earth's ecosystem and learn how living things depend on each other.

## Technical details

Original title: **Earth Sim - Kids Science Game Plan**.

> **Concept:** A simulation game where a barren, desert-like Earth slowly comes to life as kids add organisms and ecosystems. Teaches how living things depend on each other to survive and thrive.
> **Target age:** Grades 4–8

---

## Educational Goal

Teach kids that **Earth's ecosystems are interdependent** no single organism survives alone. By building the ecosystem themselves, they intuitively learn:

- Food chains and webs
- The role of producers, consumers, and decomposers
- Why biodiversity matters
- Cause and effect in nature (add bees → flowers grow → more animals arrive)

---

## Core Concept

The player is given a **barren, low-poly Earth** (desert/rock surface, no life, no water colour). They are given organisms and elements to place on the Earth. Each placement triggers chain reactions the world slowly fills with colour, life, and sound as the ecosystem grows.

Wrong combinations (e.g. adding predators before prey exists) cause decline. The Earth "reacts" visually to the player's choices.

---

## Gameplay Loop

```
Start → Barren Earth
  ↓
Place Sunlight / Water (abiotic foundations)
  ↓
Add Producers (grass, algae, trees)
  ↓
Add Primary Consumers (insects, small fish, rabbits)
  ↓
Add Secondary Consumers (birds, larger fish, foxes)
  ↓
Earth thrives → level complete
```

Each step is guided by a "hint" system the Earth shows warning signs if something is missing (dry cracks = needs water, grey plants = needs pollinators, etc.)

---

### Grassland biome

| Element        | Type               | Unlocks                           |
| -------------- | ------------------ | --------------------------------- |
| Sunlight       | Abiotic            | Required for all plants           |
| Rain / Water   | Abiotic            | Required for all life             |
| Grass          | Producer           | Unlocks insects + rabbits         |
| Trees          | Producer           | Unlocks birds                     |
| Insects / Bees | Primary consumer   | Unlocks flowers, pollinates trees |
| Rabbits        | Primary consumer   | Unlocks foxes                     |
| Birds          | Secondary consumer | Balances insects                  |
| Foxes          | Secondary consumer | Balances rabbits                  |

---

## Tech Plan

**Platform:** Web (HTML/JS/Canvas) or Unity TBD
**Art style:** Low-poly 3D globe (inspired by reference image) or stylised 2D top-down

### Key systems needed:

1. **Globe / world renderer** rotating low-poly Earth model
2. **State system** tracks which organisms are placed, their populations
3. **Chain reaction engine** simple rules: if X exists → Y can survive
4. **Visual feedback** Earth colour/texture changes based on ecosystem health
5. **UI panel** organism card picker (drag or click to place)
6. **Win/lose condition** ecosystem health meter

---

## MVP Implemented in this Repository (Layout + Concept Demo)

The current implementation focuses on a **single playable grassland demo slice** for Grades 4–8:

- `TerraBloom.html` acts as the **marketing/intro page**
- `game.html` is the **playable layout prototype**
- Uses the existing 8-step progression:
  - Sunlight → Rain → Grass/Trees → Bees/Rabbits → Birds/Foxes
- Demonstrates ecosystem interdependence through:
  - unlock-order card placement
  - ecosystem health meter + stage labels
  - reversible dependency collapse when key organisms are removed
  - kid-friendly learning panel (objective, chain reaction, why-it-matters)

### Explicitly Deferred (Not in MVP)

- Full simulation/population math
- Advanced weather/human industry loops
- Multi-biome progression
- Save/load and long-term progression systems

---

## Science Concepts Covered

| Concept                   | Grade level | How it appears in game             |
| ------------------------- | ----------- | ---------------------------------- |
| Food chains               | Grade 4–5   | Placement order unlocks            |
| Producers vs consumers    | Grade 4–5   | Card labels + descriptions         |
| Interdependence           | Grade 5–6   | Chain reactions                    |
| Ecosystems                | Grade 6–7   | Biome health system                |
| Biodiversity              | Grade 7–8   | More species = higher health score |
| Abiotic vs biotic factors | Grade 6–7   | Water/sun as foundation unlocks    |

---

## Future Expansion (Post-Demo)

- [ ] Multiple biomes: Ocean, Arctic, Rainforest, Desert
- [ ] Human impact mechanic pollution, deforestation, rewilding
- [ ] Time-lapse view showing ecosystem evolving over decades
- [ ] Multiplayer: two kids build competing planets
- [ ] Cars / transport mechanic tied to emissions affecting climate (links to original car idea)

---

## Related Notes

- [[Kids Game Ideas]] original brainstorm
- [[Forces and Motion Game]] alternative car-based concept

---
