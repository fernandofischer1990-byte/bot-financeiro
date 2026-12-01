import { useState, useMemo } from 'react';
import { format } from 'date-fns';
import { formatCurrency } from '@/lib/constants';
import { getPeriodLabel } from '@/lib/periodUtils';
import { ptBR } from 'date-fns/locale';
import { CategoryChart } from './CategoryChart';
import { MonthlyChart } from './MonthlyChart';
import { PatrimonyDistributionChart } from './PatrimonyDistributionChart';
import { NetWorthChart } from './NetWorthChart';
import { TransactionList } from './TransactionList';
import { DashboardFilters, FilterState } from './DashboardFilters';
import { EditTransactionDialog } from './EditTransactionDialog';
import { EmptyState } from './EmptyState';
import { InsightsPanel } from './InsightsPanel';
import { TransactionMetrics, Transaction } from '@/contexts/TransactionsContext';
import { useInvestmentsContext } from '@/contexts/InvestmentsContext';
import { useTransactionsContext } from '@/contexts/TransactionsContext';
import { getOperationalMonthTotals, getCurrentMonthKey } from '@/lib/metricsCalculator';
import {
  Wallet, Briefcase, Coins, TrendingUp, TrendingDown, RefreshCw, AlertCircle,
  PiggyBank, Percent, Plus, Upload,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

interface DashboardProps {
  metrics: TransactionMetrics;
  /** Resumo geral (sem filtro) do banco, usado para tendências mensais. */
  overallMetrics?: TransactionMetrics;
  transactions: Transaction[];
  loading: boolean;
  loadError?: string | null;
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onDeleteTransaction?: (id: string) => void;
  onUpdateTransaction?: (id: string, updates: Partial<Transaction>) => Promise<boolean>;
  onRetry?: () => void;
  onNavigate?: (tab: string) => void;
}

function pct(curr: number, prev: number): number | null {
  if (!prev || prev === 0) return null;
  return ((curr - prev) / Math.abs(prev)) * 100;
}

export function Dashboard({
  metrics,
  overallMetrics,
  transactions,
  loading,
  loadError,
  filters,
  onFiltersChange,
  onDeleteTransaction,
  onUpdateTransaction,
  onRetry,
  onNavigate,
}: DashboardProps) {
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const { investments } = useInvestmentsContext();
  const { transactions: allTransactions } = useTransactionsContext();

  // Month-over-month — usa a fonte única de cálculo (metricsCalculator)
  const trends = useMemo(() => {
    const now = new Date();
    const currKey = getCurrentMonthKey(now);
    const prevKey = getCurrentMonthKey(new Date(now.getFullYear(), now.getMonth() - 1, 1));
    const server = overallMetrics?.monthlyTotals;
    const fromServer = (key: string) => {
      const m = server?.[key.slice(0, 7)] ?? { income: 0, expenses: 0 };
      return { income: m.income, expenses: m.expenses, balance: m.income - m.expenses };
    };
    // Prefere o resumo agregado do banco; varre transações só como fallback.
    const curr = server ? fromServer(currKey) : getOperationalMonthTotals(allTransactions, currKey);
    const prev = server ? fromServer(prevKey) : getOperationalMonthTotals(allTransactions, prevKey);
    return {
      balanceTrend: pct(curr.balance, prev.balance),
      incomeTrend: pct(curr.income, prev.income),
      expenseTrend: pct(curr.expenses, prev.expenses),
      currMonthIncome: curr.income,
      currMonthExpense: curr.expenses,
      monthSavings: curr.balance,
      savingsRate: curr.income > 0 ? (curr.balance / curr.income) * 100 : 0,
    };
  }, [overallMetrics?.monthlyTotals, allTransactions]);

  if (loading) {
    return (
      <div className="space-y-6">
        {loadError ? (
          <div className="flex flex-col items-center justify-center p-6 bg-destructive/10 border border-destructive/20 rounded-xl text-center">
            <AlertCircle className="h-8 w-8 text-destructive mb-3" />
            <p className="text-destructive font-medium mb-1">Não foi possível carregar suas transações</p>
            <p className="text-sm text-muted-foreground mb-4">{loadError}</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onRetry}>
                <RefreshCw className="h-4 w-4 mr-2" /> Tentar novamente
              </Button>
              <Button variant="ghost" size="sm" onClick={() => window.location.reload()}>Recarregar página</Button>
            </div>
          </div>
        ) : (
          <>
            <Skeleton className="h-[60px] rounded-xl" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-[120px] rounded-xl" />)}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Skeleton className="h-[340px] rounded-xl" />
              <Skeleton className="h-[340px] rounded-xl" />
            </div>
            <Skeleton className="h-[450px] rounded-xl" />
          </>
        )}
      </div>
    );
  }

  if (allTransactions.length === 0 && investments.length === 0 && !loadError) {
    return (
      <EmptyState
        icon={Wallet}
        title="Vamos começar?"
        description="Nenhum dado financeiro ainda. Registre sua primeira movimentação, importe um extrato ou cadastre um investimento."
        actions={
          <>
            <Button onClick={() => onNavigate?.('add')}>
              <Plus className="h-4 w-4 mr-1" /> Nova transação
            </Button>
            <Button variant="outline" onClick={() => onNavigate?.('import')}>
              <Upload className="h-4 w-4 mr-1" /> Importar extrato
            </Button>
            <Button variant="ghost" onClick={() => onNavigate?.('investments')}>
              <Briefcase className="h-4 w-4 mr-1" /> Cadastrar investimento
            </Button>
          </>
        }
      />
    );
  }

  const availablePct = metrics.netWorth > 0
    ? Math.min(100, Math.max(0, (Math.max(0, metrics.availableBalance) / metrics.netWorth) * 100))
    : 0;
  const monthLabel = format(new Date(), "MMMM 'de' yyyy", { locale: ptBR });
  const filterLabel = filters.period === 'custom' && filters.startDate && filters.endDate
    ? `${format(filters.startDate, 'dd/MM/yyyy')} – ${format(filters.endDate, 'dd/MM/yyyy')}`
    : getPeriodLabel(filters.period);

  const handleSaveTransaction = async (id: string, updates: Partial<Transaction>) => {
    if (!onUpdateTransaction) return false;
    const ok = await onUpdateTransaction(id, updates);
    if (ok) setEditingTransaction(null);
    return ok;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <DashboardFilters filters={filters} onFiltersChange={onFiltersChange} />

      <InsightsPanel transactions={allTransactions} metrics={metrics} investments={investments} />

      {/* Patrimônio (hero) */}
      <section className="rounded-2xl border bg-card p-5 shadow-sm" aria-label="Patrimônio">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
              <Coins className="h-3.5 w-3.5" /> Patrimônio total · hoje
            </p>
            <p className="mt-1 text-3xl md:text-4xl font-bold tabular-nums">{formatCurrency(metrics.netWorth)}</p>
          </div>
          {trends.balanceTrend != null && (
            <span className={`text-xs font-medium rounded-full px-2 py-1 ${trends.balanceTrend >= 0 ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
              Saldo do mês {trends.balanceTrend >= 0 ? '+' : ''}{trends.balanceTrend.toFixed(1)}% vs mês anterior
            </span>
          )}
        </div>
        <div className="mt-4 h-2 rounded-full bg-muted overflow-hidden flex" aria-hidden>
          <div className="h-full bg-success" style={{ width: `${availablePct}%` }} />
          <div className="h-full bg-primary" style={{ width: `${100 - availablePct}%` }} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success" /><Wallet className="h-3.5 w-3.5" /> Saldo disponível</p>
            <p className="text-lg font-semibold tabular-nums">{formatCurrency(metrics.availableBalance)}</p>
            <p className="text-xs text-muted-foreground">{availablePct.toFixed(0)}% do patrimônio</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /><Briefcase className="h-3.5 w-3.5" /> Investimentos</p>
            <p className="text-lg font-semibold tabular-nums">{formatCurrency(metrics.investedBalance)}</p>
            <p className="text-xs text-muted-foreground">{(100 - availablePct).toFixed(0)}% · {investments.length} ativo{investments.length === 1 ? '' : 's'}</p>
          </div>
        </div>
      </section>

      {/* Faixa do mês corrente (independente do filtro) */}
      <section className="rounded-xl border bg-card px-4 py-3 shadow-sm" aria-label={`Resumo de ${monthLabel}`}>
        <p className="text-xs text-muted-foreground mb-2">Mês atual · {monthLabel} <span className="opacity-70">(não muda com o filtro)</span></p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StripItem icon={TrendingUp} label="Receitas" value={formatCurrency(trends.currMonthIncome)} tone="text-success" trend={trends.incomeTrend} />
          <StripItem icon={TrendingDown} label="Despesas" value={formatCurrency(trends.currMonthExpense)} tone="text-destructive" trend={trends.expenseTrend} invert />
          <StripItem icon={PiggyBank} label="Economia" value={formatCurrency(trends.monthSavings)} tone={trends.monthSavings >= 0 ? 'text-success' : 'text-destructive'} />
          <StripItem icon={Percent} label="Taxa de poupança" value={`${trends.savingsRate.toFixed(1)}%`} tone={trends.savingsRate >= 20 ? 'text-success' : trends.savingsRate >= 0 ? 'text-foreground' : 'text-destructive'} hint="Meta: 20%" />
        </div>
      </section>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryChart data={metrics.byCategory} periodLabel={`Período: ${filterLabel}`} />
        <MonthlyChart data={metrics.monthlyData} />
        <PatrimonyDistributionChart available={metrics.availableBalance} invested={metrics.investedBalance} />
        <NetWorthChart data={metrics.monthlyNetWorth} />
      </div>

      {transactions.length === 0 ? (
        <EmptyState
          icon={Wallet}
          title="Nenhuma movimentação no filtro atual"
          description="Ajuste o período ou limpe os filtros para visualizar suas transações."
          actions={
            <Button variant="outline" onClick={() => onFiltersChange({ period: 'all', type: 'all', category: 'all', startDate: null, endDate: null })}>
              Limpar filtros
            </Button>
          }
        />
      ) : (
        <TransactionList
          transactions={transactions}
          onDelete={onDeleteTransaction}
          onEdit={setEditingTransaction}
          maxItems={15}
          serverFilters={{
            type: filters.type === 'all' ? undefined : filters.type,
            category: filters.category === 'all' ? undefined : filters.category,
            startDate: filters.startDate ? format(filters.startDate, 'yyyy-MM-dd') : undefined,
            endDate: filters.endDate ? format(filters.endDate, 'yyyy-MM-dd') : undefined,
          }}
          hasActiveFilters={filters.period !== 'all' || filters.type !== 'all' || filters.category !== 'all'}
          onClearFilters={() => onFiltersChange({ period: 'all', type: 'all', category: 'all', startDate: null, endDate: null })}
        />
      )}

      <EditTransactionDialog
        transaction={editingTransaction}
        open={!!editingTransaction}
        onOpenChange={(open) => !open && setEditingTransaction(null)}
        onSave={handleSaveTransaction}
      />
    </div>
  );
}

function StripItem({ icon: Icon, label, value, tone, trend, invert, hint }: {
  icon: typeof Wallet; label: string; value: string; tone: string;
  trend?: number | null; invert?: boolean; hint?: string;
}) {
  const good = trend != null && (invert ? trend <= 0 : trend >= 0);
  return (
    <div className="min-w-0">
      <p className="text-xs text-muted-foreground flex items-center gap-1"><Icon className="h-3.5 w-3.5" /> {label}</p>
      <p className={`text-base font-semibold tabular-nums truncate ${tone}`}>{value}</p>
      {trend != null ? (
        <p className={`text-[11px] ${good ? 'text-success' : 'text-destructive'}`}>{trend >= 0 ? '+' : ''}{trend.toFixed(1)}% vs mês anterior</p>
      ) : hint ? <p className="text-[11px] text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
