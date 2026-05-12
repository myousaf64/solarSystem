import test from "node:test";
import assert from "node:assert/strict";
import "../ecosystem-logic.js";

const {
  checkRequirements,
  getMissingRequirementNames,
  removeInvalidDependents,
  placeOrToggleOrganism,
  calculateHealth,
  calculateStatus,
} = globalThis.EcosystemLogic;

const organisms = [
  { id: "sun", name: "Sunlight", requires: [] },
  { id: "water", name: "Rain", requires: [] },
  { id: "grass", name: "Grass", requires: ["sun", "water"] },
  { id: "rabbit", name: "Rabbits", requires: ["grass"] },
  { id: "fox", name: "Foxes", requires: ["rabbit"] },
];

test("checkRequirements validates dependencies and handles unknown id", () => {
  assert.equal(checkRequirements("grass", new Set(["sun"]), organisms), false);
  assert.equal(
    checkRequirements("grass", new Set(["sun", "water"]), organisms),
    true,
  );
  assert.equal(checkRequirements("unknown", new Set(["sun"]), organisms), false);
});

test("getMissingRequirementNames returns unresolved prerequisite names", () => {
  assert.deepEqual(
    getMissingRequirementNames("grass", new Set(["sun"]), organisms),
    ["Rain"],
  );
  assert.deepEqual(
    getMissingRequirementNames("grass", new Set(["sun", "water"]), organisms),
    [],
  );
});

test("removeInvalidDependents performs transitive cleanup", () => {
  const cleaned = removeInvalidDependents(
    new Set(["sun", "water", "grass", "rabbit", "fox"]),
    organisms,
  );
  assert.deepEqual([...cleaned].sort(), ["fox", "grass", "rabbit", "sun", "water"]);

  const cleanedAfterWaterLoss = removeInvalidDependents(
    new Set(["sun", "grass", "rabbit", "fox"]),
    organisms,
  );
  assert.deepEqual([...cleanedAfterWaterLoss].sort(), ["sun"]);
});

test("placeOrToggleOrganism places valid organism and sets bounce pulse", () => {
  const result = placeOrToggleOrganism("grass", new Set(["sun", "water"]), organisms);
  assert.deepEqual([...result.nextPlaced].sort(), ["grass", "sun", "water"]);
  assert.equal(result.warning, null);
  assert.equal(result.pulseId, "grass-bounce");
  assert.equal(result.pulseTimeoutMs, 600);
  assert.equal(result.warningTimeoutMs, null);
});

test("placeOrToggleOrganism warns when prerequisites are missing", () => {
  const result = placeOrToggleOrganism("grass", new Set(["sun"]), organisms);
  assert.deepEqual([...result.nextPlaced], ["sun"]);
  assert.equal(result.warning, "Grass needs Rain first!");
  assert.equal(result.pulseId, "grass-shake");
  assert.equal(result.pulseTimeoutMs, 500);
  assert.equal(result.warningTimeoutMs, 2400);
});

test("placeOrToggleOrganism removes dependents when toggling off a base organism", () => {
  const result = placeOrToggleOrganism(
    "water",
    new Set(["sun", "water", "grass", "rabbit", "fox"]),
    organisms,
  );
  assert.deepEqual([...result.nextPlaced].sort(), ["sun"]);
  assert.equal(result.warning, null);
  assert.equal(result.pulseId, null);
  assert.equal(result.pulseTimeoutMs, null);
  assert.equal(result.warningTimeoutMs, null);
});

test("calculateHealth rounds percentages and caps at 100", () => {
  assert.equal(calculateHealth(0, 8), 0);
  assert.equal(calculateHealth(1, 8), 13);
  assert.equal(calculateHealth(7, 8), 88);
  assert.equal(calculateHealth(10, 8), 100);
});

test("calculateStatus returns the expected tier labels and colors", () => {
  assert.deepEqual(calculateStatus(0), { label: "Barren", color: "#A26538" });
  assert.deepEqual(calculateStatus(1), { label: "Stirring", color: "#E07A3E" });
  assert.deepEqual(calculateStatus(2), { label: "Stirring", color: "#E07A3E" });
  assert.deepEqual(calculateStatus(3), { label: "Sprouting", color: "#F5C04A" });
  assert.deepEqual(calculateStatus(5), { label: "Sprouting", color: "#F5C04A" });
  assert.deepEqual(calculateStatus(6), { label: "Thriving", color: "#7AB648" });
  assert.deepEqual(calculateStatus(7), { label: "Thriving", color: "#7AB648" });
  assert.deepEqual(calculateStatus(8), { label: "Bloomed!", color: "#4F8A35" });
});
