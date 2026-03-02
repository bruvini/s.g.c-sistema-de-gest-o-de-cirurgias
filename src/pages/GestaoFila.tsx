import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { useSolicitacoes } from "@/hooks/useFirestore";
import { STATUS_ORDER, STATUS_LABELS, StatusSolicitacao } from "@/types";
import StatusBadge from "@/components/StatusBadge";
import EstadoVazio from "@/components/EstadoVazio";
import PacienteDetalheModal from "@/components/PacienteDetalheModal";
import type { Solicitacao } from "@/types";

const columnColors: Record<StatusSolicitacao, string> = {
  CADASTRADOS: "border-t-primary",
  AGUARDA_RETORNO_SMS: "border-t-status-aguardando-sms",
  RETORNO_AMBULATORIO: "border-t-accent",
  RETORNO_INVESTIGACAO: "border-t-status-aguardando-ses",
  NEGADOS_SMS: "border-t-destructive",
  AGUARDA_RETORNO_SES: "border-t-status-aguardando-sms",
  NEGADOS_SES: "border-t-destructive",
  AUTORIZADOS_SES: "border-t-status-autorizado",
};

const GestaoFila = () => {
  const { solicitacoes, carregando } = useSolicitacoes();
  const [solicitacaoSelecionada, setSolicitacaoSelecionada] = useState<Solicitacao | null>(null);

  const porStatus = (status: StatusSolicitacao) =>
    solicitacoes.filter((s) => s.status === status);

  return (
    <AppLayout>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground tracking-tight">Gestão de Fila</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Visualize e gerencie as solicitações por etapa do fluxo
        </p>
      </div>

      {carregando ? (
        <div className="text-center py-12">
          <p className="text-sm text-muted-foreground">Carregando solicitações...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {STATUS_ORDER.map((status) => {
            const items = porStatus(status);
            return (
              <div
                key={status}
                className={`bg-card rounded-lg border border-t-4 ${columnColors[status]} flex flex-col`}
              >
                {/* Header da coluna */}
                <div className="p-3 border-b">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-foreground uppercase tracking-wide">
                      {STATUS_LABELS[status]}
                    </h3>
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-muted text-xs font-bold text-foreground">
                      {items.length}
                    </span>
                  </div>
                </div>

                {/* Cards */}
                <div className="p-2 space-y-2 flex-1 min-h-[120px] max-h-[500px] overflow-y-auto">
                  {items.length === 0 ? (
                    <div className="flex items-center justify-center h-full py-6">
                      <p className="text-xs text-muted-foreground">Nenhum paciente nesta etapa</p>
                    </div>
                  ) : (
                    items.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setSolicitacaoSelecionada(s)}
                        className="w-full text-left rounded-md border bg-background p-3 hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <p className="text-sm font-medium text-foreground truncate">{s.pacienteNome}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">{s.descricaoProcedimento}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-[10px] text-muted-foreground">{s.dataSolicitacao}</span>
                          {s.prioridade !== "normal" && (
                            <span className="text-[10px] font-bold text-destructive uppercase">
                              {s.prioridade}
                            </span>
                          )}
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal de detalhes */}
      <PacienteDetalheModal
        solicitacao={solicitacaoSelecionada}
        aberto={!!solicitacaoSelecionada}
        onFechar={() => setSolicitacaoSelecionada(null)}
      />
    </AppLayout>
  );
};

export default GestaoFila;
