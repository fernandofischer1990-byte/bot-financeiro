import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getCategoryLabel, formatCurrency } from '@/lib/constants';

interface CategoryChartProps {
  data: Record<string, number>;
  periodLabel?: string;
}

const COLORS = Array.from({ length: 9 }, (_, i) => `hsl(var(--chart-${i + 1}))`);

export function CategoryChart({ data, periodLabel }: CategoryChartProps) {
  const entries = Object.entries(data)
    .filter(([, value]) => value > 0)
    .sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((s, [, v]) => s + v, 0);
  const top = entries.slice(0, 8);
  const rest = entries.slice(8).reduce((s, [, v]) => s + v, 0);
  const chartData = [
    ...top.map(([category, value]) => ({ name: getCategoryLabel(category), value })),
    ...(rest > 0 ? [{ name: 'Outras', value: rest }] : []),
  ].map((d, i) => ({ ...d, color: COLORS[i % COLORS.length], pct: total > 0 ? (d.value / total) * 100 : 0 }));

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Gastos por Categoria</CardTitle>
        {periodLabel && <p className="text-xs text-muted-foreground">{periodLabel}</p>}
      </CardHeader>
      {chartData.length === 0 ? (
        <CardContent className="h-[300px] flex items-center justify-center">
          <p className="text-muted-foreground text-sm">Nenhum gasto no período</p>
        </CardContent>
      ) : (
        <CardContent className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-4 items-center min-h-[300px]">
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                  {chartData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ol className="space-y-2">
            {chartData.map((e) => (
              <li key={e.name} className="text-sm">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: e.color }} aria-hidden />
                  <span className="flex-1 truncate">{e.name}</span>
                  <span className="tabular-nums font-medium">{formatCurrency(e.value)}</span>
                  <span className="tabular-nums text-xs text-muted-foreground w-12 text-right">{e.pct.toFixed(1)}%</span>
                </div>
                <div className="mt-1 h-1 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${e.pct}%`, backgroundColor: e.color }} />
                </div>
              </li>
            ))}
          </ol>
        </CardContent>
      )}
    </Card>
  );
}
