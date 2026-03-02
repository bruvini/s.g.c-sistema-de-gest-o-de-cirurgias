import { MetricasDashboard, STATUS_LABELS, StatusSolicitacao } from "@/types";

const barColors: Record<StatusSolicitacao, string> = {
  cadastrado: "bg-primary",
  aguardando_sms: "bg-status-aguardando-sms",
  aprovado_sms: "bg-status-aprovado",
  negado_sms: "bg-destructive",
  aguardando_ses: "bg-status-aguardando-ses",
  autorizado_agendamento: "bg-status-autorizado",
};

interface StatusDistribuicaoProps {
  metricas: MetricasDashboard;
}

const StatusDistribuicao = ({ metricas }: StatusDistribuicaoProps) => {
  const total = metricas.totalSolicitacoes || 1;
  const statusList = Object.entries(metricas.porStatus) as [StatusSolicitacao, number][];

  return (
    <div className="bg-card rounded-lg border p-5">
      <h3 className="text-sm font-semibold text-foreground mb-4">Distribuição por Status</h3>
      <div className="space-y-3">
        {statusList.map(([status, count]) => {
          const pct = Math.round((count / total) * 100);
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
