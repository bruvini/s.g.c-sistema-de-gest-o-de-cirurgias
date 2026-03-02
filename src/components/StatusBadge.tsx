import { StatusSolicitacao, STATUS_LABELS } from "@/types";

interface StatusBadgeProps {
  status: StatusSolicitacao;
  tamanho?: "sm" | "md";
}

const statusStyles: Record<StatusSolicitacao, string> = {
  CADASTRADOS: "bg-primary/10 text-primary border-primary/20",
  AGUARDA_RETORNO_SMS: "bg-status-aguardando-sms/10 text-status-aguardando-sms border-status-aguardando-sms/20",
  RETORNO_AMBULATORIO: "bg-accent/10 text-accent border-accent/20",
  RETORNO_INVESTIGACAO: "bg-status-aguardando-ses/10 text-status-aguardando-ses border-status-aguardando-ses/20",
  NEGADOS_SMS: "bg-destructive/10 text-destructive border-destructive/20",
  AGUARDA_RETORNO_SES: "bg-status-aguardando-sms/10 text-status-aguardando-sms border-status-aguardando-sms/20",
  NEGADOS_SES: "bg-destructive/10 text-destructive border-destructive/20",
  AUTORIZADOS_SES: "bg-status-autorizado/10 text-status-autorizado border-status-autorizado/20",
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
