import AppLayout from "@/components/AppLayout";
import StatCard from "@/components/StatCard";
import StatusDistribuicao from "@/components/StatusDistribuicao";
import StatusTimeline from "@/components/StatusTimeline";
import SolicitacoesRecentes from "@/components/SolicitacoesRecentes";
import AuditoriaRecente from "@/components/AuditoriaRecente";
import { calcularMetricas } from "@/data/mock";
import {
  IconPacientes,
  IconSolicitacoes,
  IconAtivo,
  IconPrioridade,
} from "@/components/icons/SvgIcons";

const Index = () => {
  const metricas = calcularMetricas();

  return (
    <AppLayout>
      {/* Cabeçalho */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground tracking-tight">Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Painel de monitoramento de cirurgias eletivas — HMSJ
        </p>
      </div>

      {/* Cards de métricas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          titulo="Total de Pacientes"
          valor={metricas.totalPacientes}
          icone={<IconPacientes />}
          descricao="Cadastrados no sistema"
          destaque
        />
        <StatCard
          titulo="Total de Solicitações"
          valor={metricas.totalSolicitacoes}
          icone={<IconSolicitacoes />}
          descricao={`${metricas.solicitacoesAtivas} ativas`}
        />
        <StatCard
          titulo="Solicitações Ativas"
          valor={metricas.solicitacoesAtivas}
          icone={<IconAtivo />}
          descricao="Em andamento no fluxo"
        />
        <StatCard
          titulo="Com Prioridade"
          valor={metricas.pacientesComPrioridade}
          icone={<IconPrioridade />}
          descricao="Urgente ou emergência"
        />
      </div>

      {/* Grid principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Coluna esquerda */}
        <div className="lg:col-span-2 space-y-6">
          <SolicitacoesRecentes />
          <AuditoriaRecente />
        </div>

        {/* Coluna direita */}
        <div className="space-y-6">
          <StatusDistribuicao metricas={metricas} />
          <StatusTimeline statusAtual="aprovado_sms" />
        </div>
      </div>
    </AppLayout>
  );
};

export default Index;
