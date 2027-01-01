// Works in whole cents so the shares always add up to the total.
export function splitBill(bill, tipPercent, people) {
  if (people < 1) return [];
  const total = Math.round((Math.round(bill * 100) * (100 + tipPercent)) / 100);
  const base = Math.floor(total / people);
  const leftover = total % people;
  return Array.from({ length: people }, (_, i) => (base + (i < leftover ? 1 : 0)) / 100);
}
