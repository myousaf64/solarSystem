(function (root) {
  const ORGANISMS = [
    {
      id: "sun",
      name: "Sunlight",
      type: "Abiotic",
      tier: 0,
      requires: [],
      desc: "The energy that powers everything. Plants need it to grow.",
      why: "Sunlight gives producers the energy to make food. No sunlight means no food web.",
      chainReaction: "Plants can now use light energy to grow.",
    },
    {
      id: "water",
      name: "Rain",
      type: "Abiotic",
      tier: 0,
      requires: [],
      desc: "Without water, no living thing survives. Adds rivers and lakes.",
      why: "Water is an abiotic factor every living thing depends on.",
      chainReaction: "Water unlocks plant growth and habitat for life.",
    },
    {
      id: "grass",
      name: "Grass",
      type: "Producer",
      tier: 1,
      requires: ["sun", "water"],
      desc: "The first life on land. Feeds insects and rabbits.",
      why: "Producers make food and start the food chain.",
      chainReaction: "Herbivores can now feed and survive.",
    },
    {
      id: "tree",
      name: "Trees",
      type: "Producer",
      tier: 1,
      requires: ["sun", "water"],
      desc: "Tall plants that shelter birds and clean the air.",
      why: "Trees add habitat and help stabilize ecosystems.",
      chainReaction: "New shelter appears for birds and pollinators.",
    },
    {
      id: "bee",
      name: "Bees",
      type: "Primary consumer",
      tier: 2,
      requires: ["grass", "tree"],
      desc: "Tiny pollinators. Make flowers bloom.",
      why: "Pollinators help plants reproduce, which supports all later life.",
      chainReaction: "Pollination boosts plant life across the biome.",
    },
    {
      id: "rabbit",
      name: "Rabbits",
      type: "Primary consumer",
      tier: 2,
      requires: ["grass"],
      desc: "Eat grass, multiply quickly. Need predators to stay in balance.",
      why: "Herbivores transfer energy from plants to higher trophic levels.",
      chainReaction: "Predators now have a stable prey source.",
    },
    {
      id: "bird",
      name: "Birds",
      type: "Secondary consumer",
      tier: 3,
      requires: ["tree", "bee"],
      desc: "Eat insects, balance the ecosystem.",
      why: "Predation helps keep populations in balance.",
      chainReaction: "Insect numbers are balanced by natural predators.",
    },
    {
      id: "fox",
      name: "Foxes",
      type: "Secondary consumer",
      tier: 3,
      requires: ["rabbit"],
      desc: "Eat rabbits, keep their numbers in check.",
      why: "Top consumers prevent overgrazing and ecosystem collapse.",
      chainReaction: "Rabbit populations are controlled, improving balance.",
    },
  ];

  const PLACEMENT_SLOTS = [
    { id: "sun", x: 78, y: 18, size: 14 },
    { id: "water", x: 18, y: 30, size: 13 },
    { id: "grass", x: 30, y: 72, size: 12 },
    { id: "tree", x: 60, y: 68, size: 14 },
    { id: "bee", x: 48, y: 40, size: 9 },
    { id: "rabbit", x: 72, y: 78, size: 11 },
    { id: "bird", x: 42, y: 24, size: 10 },
    { id: "fox", x: 22, y: 60, size: 12 },
  ];

  const PROGRESSION_ORDER = [
    "sun",
    "water",
    "grass",
    "tree",
    "bee",
    "rabbit",
    "bird",
    "fox",
  ];

  const OBJECTIVES = {
    start: "Place abiotic foundations first: Sunlight and Rain.",
    complete: "Amazing! Your grassland ecosystem is fully connected.",
  };

  root.EcosystemConfig = {
    ORGANISMS,
    PLACEMENT_SLOTS,
    PROGRESSION_ORDER,
    OBJECTIVES,
  };
})(typeof globalThis !== "undefined" ? globalThis : window);
