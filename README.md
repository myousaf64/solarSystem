# Earth Sim - Kids Science Game Plan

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

## 4-Day Build Schedule

### Day 1 Foundation

- [ ] Set up project (framework decision)
- [ ] Build the globe / world visual
- [ ] Implement barren Earth starting state
- [ ] Basic click/place interaction

### Day 2 Core Logic

- [ ] Build state system (track placed organisms)
- [ ] Implement chain reaction rules (if/then logic)
- [ ] Visual transitions (barren → green as life is added)
- [ ] Add 4–5 organisms from the demo set

### Day 3 Polish + Feedback

- [ ] Health/thriving meter UI
- [ ] Warning indicators (cracked earth, wilting plants)
- [ ] Sound effects (birds, wind, rain)
- [ ] Organism info cards (tap to learn what each one does)

### Day 4 Content + Testing

- [ ] Complete the full grassland biome chain
- [ ] Add introductory tutorial / first-time guidance
- [ ] Bug fixes and playtesting with a kid if possible
- [ ] Export / deploy demo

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

_Created: 25/4/2026_
