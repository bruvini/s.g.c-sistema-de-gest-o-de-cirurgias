import { useEffect, useState, useMemo } from "react";
import { Solicitacao, STATUS_LABELS, PRIORIDADE_LABELS } from "@/types";
import { useAuditoria, buscarPaciente } from "@/hooks/useFirestore";
import type { Paciente, RegistroAuditoria } from "@/types";
import StatusBadge from "./StatusBadge";
import { IconFechar, IconRelogio } from "./icons/SvgIcons";

interface Props {
  solicitacao: Solicitacao | null;
  aberto: boolean;
  onFechar: () => void;
}

const PacienteDetalheModal = ({ solicitacao, aberto, onFechar }: Props) => {
  const [paciente, setPaciente] = useState<Paciente | null>(null);
  const { registros: auditoriaSolicitacao, carregando: carregandoAuditSol } = useAuditoria(solicitacao?.id);
  const { registros: auditoriaPaciente, carregando: carregandoAuditPac } = useAuditoria(solicitacao?.pacienteId);

  useEffect(() => {
    if (solicitacao?.pacienteId) {
      buscarPaciente(solicitacao.pacienteId).then(setPaciente);
    } else {
      setPaciente(null);
    }
  }, [solicitacao?.pacienteId]);

  const todosRegistros = useMemo(
    () =>
      [...auditoriaSolicitacao, ...auditoriaPaciente].sort((a, b) =>
        b.dataHora > a.dataHora ? 1 : -1
      ),
    [auditoriaSolicitacao, auditoriaPaciente]
  );

  if (!aberto || !solicitacao) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end">
      {/* Overlay */}
      <div className="absolute inset-0 bg-foreground/30" onClick={onFechar} />

      {/* Side Panel */}
      <div className="relative z-10 h-full w-full max-w-lg bg-card shadow-xl overflow-y-auto animate-fade-in">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-lg font-bold text-foreground">Detalhes da Solicitação</h2>
          <button onClick={onFechar} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Fechar">
            <IconFechar className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status */}
          <div className="flex items-center gap-3">
            <StatusBadge status={solicitacao.status} tamanho="md" />
            {solicitacao.prioridade !== "normal" && (
              <span className="text-sm font-bold text-destructive">
                {PRIORIDADE_LABELS[solicitacao.prioridade]}
              </span>
            )}
          </div>

          {/* Dados do Paciente */}
          <section>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-3">
              Dados do Paciente
            </h3>
            <div className="bg-muted/50 rounded-md p-4 space-y-2 text-sm">
              <InfoRow label="Nome" valor={paciente?.nomeCompleto || solicitacao.pacienteNome} />
              <InfoRow label="CNS" valor={paciente?.cns || "—"} />
              <InfoRow label="Cidade" valor={paciente?.cidadeResidencia || "—"} />
              <InfoRow label="Nascimento" valor={paciente?.dataNascimento || "—"} />
              <InfoRow label="Nome da Mãe" valor={paciente?.nomeMae || "—"} />
            </div>
          </section>

          {/* Dados da Solicitação */}
          <section>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-3">
              Dados da Solicitação
            </h3>
            <div className="bg-muted/50 rounded-md p-4 space-y-2 text-sm">
              <InfoRow label="Procedimento" valor={solicitacao.descricaoProcedimento} />
              <InfoRow label="CID-10" valor={solicitacao.cid10} />
              <InfoRow label="SIGTAP" valor={solicitacao.numeroProcedimentoSIGTAP} />
              <InfoRow label="Origem" valor={solicitacao.origem} />
              <InfoRow label="Data Solicitação" valor={solicitacao.dataSolicitacao} />
              <InfoRow label="Nº Atend. Ambulatorial" valor={solicitacao.numeroAtendimentoAmbulatorial} />
              <InfoRow label="Prontuário MV PEP" valor={solicitacao.numeroProntuarioMVPEP} />
              <InfoRow label="Médico" valor={solicitacao.medicoSolicitante} />
              <InfoRow label="Especialidade" valor={solicitacao.especialidade} />
              {solicitacao.numeroSISREG && <InfoRow label="Nº SISREG" valor={solicitacao.numeroSISREG} />}
              {solicitacao.motivoPrioridade && (
                <InfoRow label="Motivo Prioridade" valor={solicitacao.motivoPrioridade} />
              )}
            </div>
          </section>

          {/* Linha do Tempo */}
          <section>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-3">
              Linha do Tempo
            </h3>
            {carregandoAuditSol || carregandoAuditPac ? (
              <p className="text-xs text-muted-foreground">Carregando...</p>
            ) : todosRegistros.length === 0 ? (
              <div className="bg-muted/50 rounded-md p-4">
                <p className="text-xs text-muted-foreground text-center">Nenhum registro de auditoria</p>
              </div>
            ) : (
              <div className="space-y-3">
                {todosRegistros.map((r) => (
                  <div key={r.id} className="flex items-start gap-3">
                    <div className="mt-0.5 text-muted-foreground">
                      <IconRelogio className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-sm text-foreground">{r.detalhes}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        {r.dataHora} — {r.usuarioNome}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ label, valor }: { label: string; valor: string }) => (
  <div className="flex justify-between gap-4">
    <span className="text-muted-foreground shrink-0">{label}</span>
    <span className="text-foreground font-medium text-right">{valor || "—"}</span>
  </div>
);

export default PacienteDetalheModal;
