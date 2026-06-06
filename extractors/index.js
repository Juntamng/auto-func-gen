// Extracts the current price and stock availability from an Amazon product detail page
export function getPriceAndStockStatus(document) {
  const results = [];

  const priceEl = document.querySelector('.apex-pricetopay-value');
  const price = priceEl ? priceEl.querySelector('.a-offscreen')?.textContent?.trim() || priceEl.textContent?.trim() : null;

  const stockEl = document.querySelector('#availability .primary-availability-message');
  const stockStatus = stockEl ? stockEl.textContent?.trim() : null;

  results.push({ price, stockStatus });

  return results;
}