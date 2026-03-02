import { StatusSolicitacao, STATUS_LABELS } from "@/types";

interface StatusBadgeProps {
  status: StatusSolicitacao;
  tamanho?: "sm" | "md";
}

const statusStyles: Record<StatusSolicitacao, string> = {
  cadastrado: "bg-primary/10 text-primary border-primary/20",
  aguardando_sms: "bg-status-aguardando-sms/10 text-status-aguardando-sms border-status-aguardando-sms/20",
  aprovado_sms: "bg-status-aprovado/10 text-status-aprovado border-status-aprovado/20",
  negado_sms: "bg-destructive/10 text-destructive border-destructive/20",
  aguardando_ses: "bg-status-aguardando-ses/10 text-status-aguardando-ses border-status-aguardando-ses/20",
  autorizado_agendamento: "bg-status-autorizado/10 text-status-autorizado border-status-autorizado/20",
};

const StatusBadge = ({ status, tamanho = "sm" }: StatusBadgeProps) => {
  const tamanhoClasses = tamanho === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm";

  return (
    <span className={`inline-flex items-center rounded-full border font-semibold ${statusStyles[status]} ${tamanhoClasses}`}>
      {STATUS_LABELS[status]}
    </span>
  );
};

export default StatusBadge;
