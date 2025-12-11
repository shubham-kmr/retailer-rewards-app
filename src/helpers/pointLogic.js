/**
 * Calculates reward points based on the transaction amount.
 * 2 points for every dollar over $100.
 * 1 point for every dollar between $50 and $100.
 * @param {number} price - The transaction amount.
 * @returns {number} The calculated reward points.
 */
export const computePoints = (price) => {
  let points = 0;
  // Use Math.floor to handle fractional cents gracefully, as points are whole numbers.
  const floorPrice = Math.floor(price); 

  // Threshold 1: Over $100 (2 points per dollar)
  if (floorPrice > 100) {
    points += (floorPrice - 100) * 2;
  }

  // Threshold 2: Between $50 and $100 (1 point per dollar)
  if (floorPrice > 50) {
    // Calculate the amount in the 51-100 range.
    const eligibleAmount = floorPrice > 100 ? 50 : floorPrice - 50;
    points += eligibleAmount;
  }

  return points;
};