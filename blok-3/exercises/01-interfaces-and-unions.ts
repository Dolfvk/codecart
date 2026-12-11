/**
 * BLOK 3 — Oefening 1: Interfaces, Optionele Properties (?) & Union Types
 * Draai dit bestand met:
 *   npm run run blok-3/exercises/01-interfaces-and-unions.ts
 */

// 1. WORKED EXAMPLE: Union type + Interface met een optioneel veld
type UserRole = 'customer' | 'admin';

interface CodeCartUser {
  id: number;
  email: string;
  role: UserRole;
  discountCode?: string; // Optioneel veld: mag weggelaten worden!
}

function formatWelcomeBanner(user: CodeCartUser): string {
  if (user.discountCode) {
    return `Welkom ${user.email} (${user.role}) — Actieve code: ${user.discountCode}`;
  }
  return `Welkom ${user.email} (${user.role})`;
}

const demoCustomer: CodeCartUser = {
  id: 1,
  email: 'starter@codecart.nl',
  role: 'customer'
};
console.log(formatWelcomeBanner(demoCustomer));

// 2. JOUW BEURT (TODO):
// a) Maak een union type 'OrderStatus' dat alleen 'draft' | 'paid' | 'shipped' toestaat.
// b) Maak een interface 'OrderSummary' met:
//    - orderId: string
//    - totalAmount: number
//    - status: OrderStatus
//    - trackingCode?: string (optioneel!)
// c) Schrijf een getypeerde functie 'describeOrder(order: OrderSummary): string'
//    en test bewust wat Error Lens doet als je status: 'verloren' probeert mee te geven!
