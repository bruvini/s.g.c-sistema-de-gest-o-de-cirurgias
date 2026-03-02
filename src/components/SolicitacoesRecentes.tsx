import { useSolicitacoes } from "@/hooks/useFirestore";
import StatusBadge from "./StatusBadge";
import { PRIORIDADE_LABELS } from "@/types";
import EstadoVazio from "./EstadoVazio";

const SolicitacoesRecentes = () => {
  const { solicitacoes, carregando } = useSolicitacoes();
  const recentes = solicitacoes.slice(0, 5);

  if (carregando) {
    return (
      <div className="bg-card rounded-lg border p-8 text-center">
        <p className="text-sm text-muted-foreground">Carregando solicitações...</p>
      </div>
    );
  }

  if (recentes.length === 0) {
    return (
      <div className="bg-card rounded-lg border">
        <div className="p-5 border-b">
          <h3 className="text-sm font-semibold text-foreground">Solicitações Recentes</h3>
        </div>
        <EstadoVazio mensagem="Nenhuma solicitação encontrada" />
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border">
      <div className="p-5 border-b">
        <h3 className="text-sm font-semibold text-foreground">Solicitações Recentes</h3>
      </div>
      <div className="divide-y">
        {recentes.map((s) => (
          <div key={s.id} className="p-4 hover:bg-muted/50 transition-colors">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground truncate">{s.pacienteNome}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{s.descricaoProcedimento}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-[10px] text-muted-foreground">{s.dataSolicitacao}</span>
                  <span className="text-[10px] text-muted-foreground">•</span>
                  <span className="text-[10px] text-muted-foreground">{s.especialidade}</span>
                  {s.prioridade !== "normal" && (
                    <>
                      <span className="text-[10px] text-muted-foreground">•</span>
                      <span className="text-[10px] font-semibold text-destructive">
                        {PRIORIDADE_LABELS[s.prioridade]}
                      </span>
                    </>
                  )}
                </div>
              </div>
              <StatusBadge status={s.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SolicitacoesRecentes;
