import { describe, it, expect } from 'vitest';
import { computeReserveMonths, findCategoriesAboveNormal } from '../dashboardInsights';

const now = new Date(2026, 11, 15);
const tx = (date: string, amount: number, category = 'food') => ({ type: 'expense', amount, category, transaction_date: date });

describe('dashboardInsights', () => {
  it('reserva = saldo / média dos 3 meses anteriores', () => {
    const txs = [tx('2026-09-10', 1000), tx('2026-10-10', 2000), tx('2026-11-10', 3000), tx('2026-12-01', 9999)];
    expect(computeReserveMonths(txs, 12000, now)).toBe(6);
  });
  it('sem histórico de gastos não mostra reserva', () => {
    expect(computeReserveMonths([], 5000, now)).toBeNull();
  });
  it('aponta categoria 30%+ acima da média', () => {
    const txs = [tx('2026-11-01', 200), tx('2026-12-01', 300), tx('2026-11-01', 100, 'transport'), tx('2026-12-01', 110, 'transport')];
    const r = findCategoriesAboveNormal(txs, now);
    expect(r.map((c) => c.category)).toEqual(['food']);
    expect(r[0].increasePct).toBe(50);
  });
});
