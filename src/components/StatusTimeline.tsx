import { STATUS_LABELS, STATUS_DESCRICOES, STATUS_ORDER, StatusSolicitacao } from "@/types";

const dotColor: Record<StatusSolicitacao, string> = {
  CADASTRADOS: "bg-primary",
  AGUARDA_RETORNO_SMS: "bg-status-aguardando-sms",
  RETORNO_AMBULATORIO: "bg-accent",
  RETORNO_INVESTIGACAO: "bg-status-aguardando-ses",
  NEGADOS_SMS: "bg-destructive",
  AGUARDA_RETORNO_SES: "bg-status-aguardando-sms",
  NEGADOS_SES: "bg-destructive",
  AUTORIZADOS_SES: "bg-status-autorizado",
};

interface StatusTimelineProps {
  statusAtual?: StatusSolicitacao;
}

const StatusTimeline = ({ statusAtual }: StatusTimelineProps) => {
  const indexAtual = statusAtual ? STATUS_ORDER.indexOf(statusAtual) : -1;

  return (
    <div className="bg-card rounded-lg border p-5">
      <h3 className="text-sm font-semibold text-foreground mb-4">Fluxo de Status</h3>
      <div className="space-y-3">
        {STATUS_ORDER.map((status, i) => {
          const atingido = i <= indexAtual;
          return (
            <div key={status} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={`w-3 h-3 rounded-full border-2 ${
                    atingido
                      ? `${dotColor[status]} border-transparent`
                      : "bg-transparent border-muted-foreground/30"
                  }`}
                />
                {i < STATUS_ORDER.length - 1 && (
                  <div className={`w-0.5 h-6 ${atingido ? "bg-primary/30" : "bg-border"}`} />
                )}
              </div>
              <div className="-mt-0.5">
                <p className={`text-sm font-medium ${atingido ? "text-foreground" : "text-muted-foreground"}`}>
                  {STATUS_LABELS[status]}
                </p>
                <p className="text-xs text-muted-foreground">{STATUS_DESCRICOES[status]}</p>
              </div>
            </div>
          );
        })}
        {/* Placeholder futuro */}
        <div className="flex items-start gap-3 opacity-50">
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full border-2 border-dashed border-muted-foreground/40" />
          </div>
          <div className="-mt-0.5">
            <p className="text-sm font-medium text-muted-foreground italic">Agendamento Cirúrgico</p>
            <p className="text-xs text-muted-foreground">Funcionalidade futura</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusTimeline;
