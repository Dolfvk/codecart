/**
 * Meegeleverde simulator voor Blok 4 (`helpers/shopSimulator.ts`)
 * Simuleert verwerkingstijden in CodeCart (magazijn & betaling) ZONDER externe API's.
 * Je hoeft dit bestand NIET aan te passen.
 */

export type PaymentMethod = 'ideal' | 'creditcard' | 'achteraf';

export function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

/**
 * Controleert met een korte vertraging of een artikel nog fysiek in het magazijn ligt.
 * Let op: Product ID 102 ("USB-C Triple Display Dock") blijkt in het magazijn net uitverkocht!
 */
export async function verifyStockInWarehouse(
  productId: number,
  requestedQty: number
): Promise<boolean> {
  await wait(350);
  if (productId === 102) {
    return false;
  }
  return requestedQty > 0 && requestedQty <= 10;
}

/**
 * Simuleert de betaalstap in de webshop:
 * - Gooit een Error als het bedrag <= 0 is
 * - Gooit een Error als 'creditcard' boven €1000,- uitkomt (daglimiet)
 * - Geeft anders een transactiekenmerk terug
 */
export async function simulatePaymentStep(
  amount: number,
  method: PaymentMethod
): Promise<string> {
  await wait(400);

  if (amount <= 0) {
    throw new Error('Betaalbedrag moet groter zijn dan €0,00.');
  }
  if (method === 'creditcard' && amount > 1000) {
    throw new Error('Creditcard-limiet van €1000,00 overschreden.');
  }

  return `TX-${method.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
}
