/**
 * Pricing helpers for palm oil seller
 * calculateSellingPrice accepts an object:
 * {
 *   buyPrice, transport, offloading, bringing,
 *   liters = 25, fillingPerContainer = 0.5, marginPercent = 2
 * }
 *
 * Formula implemented (matches example provided):
 * baseCost = buyPrice + transport + offloading + bringing
 * units = liters / fillingPerContainer
 * fillingUnitCost = baseCost / units
 * finalBase = baseCost + fillingUnitCost
 * sellingPrice = finalBase * (1 + marginPercent/100)
 * sellingPerLiter = sellingPrice / liters
 */

export function calculateSellingPrice({
  buyPrice,
  transport = 0,
  offloading = 0,
  bringing = 0,
  liters = 25,
  fillingPerContainer = 0.5,
  marginPercent = 2,
} = {}) {
  if (!buyPrice || buyPrice <= 0) {
    throw new Error("buyPrice must be a positive number");
  }

  if (!liters || liters <= 0) {
    throw new Error("liters must be a positive number");
  }

  if (!fillingPerContainer || fillingPerContainer <= 0) {
    throw new Error("fillingPerContainer must be a positive number");
  }

  const baseCost =
    Number(buyPrice) +
    Number(transport) +
    Number(offloading) +
    Number(bringing);
  const units = Number(liters) / Number(fillingPerContainer);
  const fillingUnitCost = baseCost / units;
  const finalBase = baseCost + fillingUnitCost;
  const sellingPrice = finalBase * (1 + Number(marginPercent) / 100);
  const sellingPerLiter = sellingPrice / Number(liters);

  return {
    baseCost,
    units,
    fillingUnitCost,
    finalBase,
    sellingPrice,
    sellingPerLiter,
  };
}

// Example helper for CLI/testing
export function example() {
  return calculateSellingPrice({
    buyPrice: 40000,
    transport: 2000,
    offloading: 50,
    bringing: 50,
    liters: 25,
    fillingPerContainer: 0.5,
    marginPercent: 2,
  });
}
