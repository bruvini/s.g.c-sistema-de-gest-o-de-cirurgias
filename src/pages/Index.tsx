import AppLayout from "@/components/AppLayout";
import StatCard from "@/components/StatCard";
import StatusDistribuicao from "@/components/StatusDistribuicao";
import SolicitacoesRecentes from "@/components/SolicitacoesRecentes";
import AuditoriaRecente from "@/components/AuditoriaRecente";
import { usePacientes, useSolicitacoes } from "@/hooks/useFirestore";
import {
  IconPacientes,
  IconSolicitacoes,
  IconAtivo,
  IconPrioridade,
} from "@/components/icons/SvgIcons";

const Index = () => {
  const { pacientes, carregando: carregandoPacientes } = usePacientes();
  const { solicitacoes, carregando: carregandoSolicitacoes } = useSolicitacoes();

  const totalPacientes = pacientes.length;
  const totalSolicitacoes = solicitacoes.length;
  const solicitacoesAtivas = solicitacoes.filter(
    (s) => !["NEGADOS_SMS", "NEGADOS_SES"].includes(s.status)
  ).length;
  const comPrioridade = solicitacoes.filter((s) => s.prioridade !== "normal").length;

  const carregando = carregandoPacientes || carregandoSolicitacoes;

  return (
    <AppLayout>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground tracking-tight">Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Painel de monitoramento de cirurgias eletivas — HMSJ
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          titulo="Total de Pacientes"
          valor={carregando ? "..." : totalPacientes}
          icone={<IconPacientes />}
          descricao="Cadastrados no sistema"
          destaque
        />
        <StatCard
          titulo="Total de Solicitações"
          valor={carregando ? "..." : totalSolicitacoes}
          icone={<IconSolicitacoes />}
          descricao={`${solicitacoesAtivas} ativas`}
        />
        <StatCard
          titulo="Solicitações Ativas"
          valor={carregando ? "..." : solicitacoesAtivas}
          icone={<IconAtivo />}
          descricao="Em andamento no fluxo"
        />
        <StatCard
          titulo="Com Prioridade"
          valor={carregando ? "..." : comPrioridade}
          icone={<IconPrioridade />}
          descricao="Urgente ou emergência"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SolicitacoesRecentes />
          <AuditoriaRecente />
        </div>
        <div className="space-y-6">
          <StatusDistribuicao />
        </div>
      </div>
    </AppLayout>
  );
};

export default Index;
