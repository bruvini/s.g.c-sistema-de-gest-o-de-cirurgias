import { StatusSolicitacao, STATUS_LABELS } from "@/types";

const etapas: { status: StatusSolicitacao; descricao: string }[] = [
  { status: "cadastrado", descricao: "Solicitação registrada no sistema" },
  { status: "aguardando_sms", descricao: "Enviada para análise da SMS" },
  { status: "aprovado_sms", descricao: "Aprovada pela SMS (com nº SISREG)" },
  { status: "aguardando_ses", descricao: "Encaminhada para a SES" },
  { status: "autorizado_agendamento", descricao: "Autorizada para agendar cirurgia" },
];

const dotColor: Record<string, string> = {
  cadastrado: "bg-primary",
  aguardando_sms: "bg-status-aguardando-sms",
  aprovado_sms: "bg-status-aprovado",
  aguardando_ses: "bg-status-aguardando-ses",
  autorizado_agendamento: "bg-status-autorizado",
};

interface StatusTimelineProps {
  statusAtual?: StatusSolicitacao;
}

const StatusTimeline = ({ statusAtual }: StatusTimelineProps) => {
  const indexAtual = statusAtual ? etapas.findIndex((e) => e.status === statusAtual) : -1;

  return (
    <div className="bg-card rounded-lg border p-5">
      <h3 className="text-sm font-semibold text-foreground mb-4">Fluxo de Status</h3>
      <div className="space-y-3">
        {etapas.map((etapa, i) => {
          const atingido = i <= indexAtual;
          return (
            <div key={etapa.status} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={`w-3 h-3 rounded-full border-2 ${
                    atingido
                      ? `${dotColor[etapa.status]} border-transparent`
                      : "bg-transparent border-muted-foreground/30"
                  }`}
                />
                {i < etapas.length - 1 && (
                  <div className={`w-0.5 h-6 ${atingido ? "bg-primary/30" : "bg-border"}`} />
                )}
              </div>
              <div className="-mt-0.5">
                <p className={`text-sm font-medium ${atingido ? "text-foreground" : "text-muted-foreground"}`}>
                  {STATUS_LABELS[etapa.status]}
                </p>
                <p className="text-xs text-muted-foreground">{etapa.descricao}</p>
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
