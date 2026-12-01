/** Cálculos das dicas do painel. Datas sempre por chave "YYYY-MM" (sem fuso). */
interface Tx { type: string; amount: number | string; category: string; transaction_date: string; financial_scope?: string | null }

function monthKey(d: Date, offset = 0): string {
  const x = new Date(d.getFullYear(), d.getMonth() + offset, 1);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`;
}

function expensesByMonth(txs: Tx[]) {
  const map = new Map<string, Map<string, number>>();
  for (const t of txs) {
    if ((t.financial_scope ?? 'operational') !== 'operational' || t.type !== 'expense') continue;
    const mk = t.transaction_date.substring(0, 7);
    const m = map.get(mk) ?? new Map<string, number>();
    m.set(t.category, (m.get(t.category) ?? 0) + Number(t.amount));
    map.set(mk, m);
  }
  return map;
}

/** Quantos meses o saldo disponível cobre a média de gastos dos 3 meses anteriores ao atual. */
export function computeReserveMonths(txs: Tx[], available: number, now: Date): number | null {
  const byMonth = expensesByMonth(txs);
  const totals = [-1, -2, -3]
    .map((o) => byMonth.get(monthKey(now, o)))
    .filter((m): m is Map<string, number> => !!m)
    .map((m) => [...m.values()].reduce((a, b) => a + b, 0));
  if (totals.length === 0) return null;
  const avg = totals.reduce((a, b) => a + b, 0) / totals.length;
  if (avg <= 0) return null;
  return Math.max(0, available) / avg;
}

/** Categorias do mês atual ≥30% acima da média dos 3 meses anteriores (mínimo R$ 50 de diferença). */
export function findCategoriesAboveNormal(txs: Tx[], now: Date) {
  const byMonth = expensesByMonth(txs);
  const curr = byMonth.get(monthKey(now));
  if (!curr) return [];
  const prev = [-1, -2, -3].map((o) => byMonth.get(monthKey(now, o))).filter((m): m is Map<string, number> => !!m);
  if (prev.length === 0) return [];
  const out: { category: string; current: number; average: number; increasePct: number }[] = [];
  for (const [category, current] of curr) {
    const average = prev.reduce((s, m) => s + (m.get(category) ?? 0), 0) / prev.length;
    if (average <= 0) continue;
    const increasePct = ((current - average) / average) * 100;
    if (increasePct >= 30 && current - average >= 50) out.push({ category, current, average, increasePct });
  }
  return out.sort((a, b) => b.current - b.average - (a.current - a.average));
}
