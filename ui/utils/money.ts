export function parsePriceToCents(priceText: string): number {
  const priceMatch = priceText.match(/-?\$?\s*(\d+(?:\.\d{1,2})?)/);

  if (!priceMatch) {
    throw new Error(`Could not parse price from "${priceText}"`);
  }

  return Math.round(Number(priceMatch[1]) * 100);
}
