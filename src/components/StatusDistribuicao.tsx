import { STATUS_LABELS, StatusSolicitacao, STATUS_ORDER } from "@/types";
import { useSolicitacoes } from "@/hooks/useFirestore";

const barColors: Record<StatusSolicitacao, string> = {
  CADASTRADOS: "bg-primary",
  AGUARDA_RETORNO_SMS: "bg-status-aguardando-sms",
  RETORNO_AMBULATORIO: "bg-accent",
  RETORNO_INVESTIGACAO: "bg-status-aguardando-ses",
  NEGADOS_SMS: "bg-destructive",
  AGUARDA_RETORNO_SES: "bg-status-aguardando-sms",
  NEGADOS_SES: "bg-destructive",
  AUTORIZADOS_SES: "bg-status-autorizado",
};

const StatusDistribuicao = () => {
  const { solicitacoes, carregando } = useSolicitacoes();

  const total = solicitacoes.length || 1;
  const porStatus = STATUS_ORDER.map((status) => ({
    status,
    count: solicitacoes.filter((s) => s.status === status).length,
  }));

  if (carregando) {
    return (
      <div className="bg-card rounded-lg border p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Distribuição por Status</h3>
        <p className="text-xs text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border p-5">
      <h3 className="text-sm font-semibold text-foreground mb-4">Distribuição por Status</h3>
      <div className="space-y-3">
        {porStatus.map(({ status, count }) => {
          const pct = solicitacoes.length > 0 ? Math.round((count / total) * 100) : 0;
          return (
            <div key={status}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">{STATUS_LABELS[status]}</span>
                <span className="text-xs font-semibold text-foreground">
                  {count} ({pct}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${barColors[status]}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatusDistribuicao;
