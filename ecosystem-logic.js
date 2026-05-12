(function (root) {
  function checkRequirements(orgId, placed, organisms) {
    const organism = organisms.find((item) => item.id === orgId);
    if (!organism) {
      return false;
    }
    return organism.requires.every((requiredId) => placed.has(requiredId));
  }

  function getMissingRequirementNames(orgId, placed, organisms) {
    const organism = organisms.find((item) => item.id === orgId);
    if (!organism) {
      return [];
    }
    return organism.requires
      .filter((requiredId) => !placed.has(requiredId))
      .map((requiredId) => {
        const requiredOrganism = organisms.find((item) => item.id === requiredId);
        return requiredOrganism ? requiredOrganism.name : requiredId;
      });
  }

  function removeInvalidDependents(placed, organisms) {
    const next = new Set(placed);
    let changed = true;
    while (changed) {
      changed = false;
      for (const organism of organisms) {
        if (
          next.has(organism.id) &&
          !organism.requires.every((requiredId) => next.has(requiredId))
        ) {
          next.delete(organism.id);
          changed = true;
        }
      }
    }
    return next;
  }

  function placeOrToggleOrganism(id, placed, organisms) {
    if (placed.has(id)) {
      const next = new Set(placed);
      next.delete(id);
      return {
        nextPlaced: removeInvalidDependents(next, organisms),
        warning: null,
        pulseId: null,
        warningTimeoutMs: null,
        pulseTimeoutMs: null,
      };
    }

    if (!checkRequirements(id, placed, organisms)) {
      const organism = organisms.find((item) => item.id === id);
      const missing = getMissingRequirementNames(id, placed, organisms).join(" & ");
      return {
        nextPlaced: new Set(placed),
        warning: `${organism.name} needs ${missing} first!`,
        pulseId: `${id}-shake`,
        warningTimeoutMs: 2400,
        pulseTimeoutMs: 500,
      };
    }

    const next = new Set(placed);
    next.add(id);
    return {
      nextPlaced: next,
      warning: null,
      pulseId: `${id}-bounce`,
      warningTimeoutMs: null,
      pulseTimeoutMs: 600,
    };
  }

  function calculateHealth(placedCount, totalOrganisms) {
    return Math.min(100, Math.round((placedCount / totalOrganisms) * 100));
  }

  function calculateStatus(placedCount) {
    if (placedCount === 0) {
      return { label: "Barren", color: "#A26538" };
    }
    if (placedCount < 3) {
      return { label: "Stirring", color: "#E07A3E" };
    }
    if (placedCount < 6) {
      return { label: "Sprouting", color: "#F5C04A" };
    }
    if (placedCount < 8) {
      return { label: "Thriving", color: "#7AB648" };
    }
    return { label: "Bloomed!", color: "#4F8A35" };
  }

  root.EcosystemLogic = {
    checkRequirements,
    getMissingRequirementNames,
    removeInvalidDependents,
    placeOrToggleOrganism,
    calculateHealth,
    calculateStatus,
  };
})(typeof globalThis !== "undefined" ? globalThis : window);
