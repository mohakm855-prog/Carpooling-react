export const DETOUR_FACTOR = 1.3;

/**
 * Look up precomputed road distance from the city_distances map.
 * Key format: `${fromId}-${toId}`
 */
export function getDistance(distanceMap, fromId, toId) {
  if (fromId === toId) return 0;
  return (
    distanceMap[`${fromId}-${toId}`] ??
    distanceMap[`${toId}-${fromId}`] ??
    Infinity
  );
}

/**
 * Calculate total road distance along an ordered array of city IDs.
 */
export function getChainDistance(distanceMap, cityIds) {
  let total = 0;
  for (let i = 0; i < cityIds.length - 1; i++) {
    const leg = getDistance(distanceMap, cityIds[i], cityIds[i + 1]);
    if (!Number.isFinite(leg)) return Infinity;
    total += leg;
  }
  return total;
}

/**
 * Sort candidate stop IDs forward by road distance from startId.
 */
export function sortForward(distanceMap, startId, candidateIds) {
  return [...candidateIds].sort(
    (a, b) => getDistance(distanceMap, startId, a) - getDistance(distanceMap, startId, b)
  );
}

/**
 * Check if adding `candidateId` keeps the full chain within 1.3x direct distance.
 */
export function fitsDetourLimit(
  distanceMap,
  startId,
  destId,
  selectedIds,
  candidateId,
  factor = DETOUR_FACTOR
) {
  const direct = getDistance(distanceMap, startId, destId);
  if (!Number.isFinite(direct) || direct <= 0) return false;

  const unique = Array.from(new Set([...selectedIds, candidateId]));
  const ordered = sortForward(distanceMap, startId, unique);
  const fullChain = [startId, ...ordered, destId];
  const chainDist = getChainDistance(distanceMap, fullChain);

  return chainDist <= direct * factor;
}

/**
 * Filter available intermediate cities that still fit within the 1.3x limit.
 */
export function getSuggestedCities(allCities, distanceMap, startId, destId, selectedIds = []) {
  const direct = getDistance(distanceMap, startId, destId);
  if (!Number.isFinite(direct) || direct <= 0) return [];

  return allCities
    .filter((c) => c.id !== startId && c.id !== destId)
    .filter((c) => {
      // Already ticked cities stay visible
      if (selectedIds.includes(c.id)) return true;
      return fitsDetourLimit(distanceMap, startId, destId, selectedIds, c.id);
    })
    .sort((a, b) => getDistance(distanceMap, startId, a.id) - getDistance(distanceMap, startId, b.id));
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateTime(iso) {
  return new Date(iso).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}