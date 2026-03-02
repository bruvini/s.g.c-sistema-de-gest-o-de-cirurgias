// Tipos do S.G.C - Sistema de Gestão de Cirurgias

export type PerfilAcesso = "administrativo" | "coordenacao" | "enfermeiro_gestor";

export type StatusSolicitacao =
  | "cadastrado"
  | "aguardando_sms"
  | "aprovado_sms"
  | "negado_sms"
  | "aguardando_ses"
  | "autorizado_agendamento";

export type Prioridade = "normal" | "urgente" | "emergencia";

export interface Paciente {
  id: string;
  nomeCompleto: string;
  cns: string; // Cartão Nacional de Saúde
  cidadeResidencia: string;
  dataNascimento: string; // DD/MM/AAAA
  nomeMae: string;
  criadoEm: string;
  atualizadoEm: string;
}

export interface Solicitacao {
  id: string;
  pacienteId: string;
  pacienteNome: string;
  origem: string;
  dataSolicitacao: string; // DD/MM/AAAA
  numeroAtendimentoAmbulatorial: string;
  numeroProntuarioMVPEP: string;
  numeroProcedimentoSIGTAP: string;
  descricaoProcedimento: string;
  cid10: string;
  medicoSolicitante: string;
  especialidade: string;
  prioridade: Prioridade;
  motivoPrioridade?: string;
  status: StatusSolicitacao;
  numeroSISREG?: string;
  criadoEm: string;
  atualizadoEm: string;
}

export interface RegistroAuditoria {
  id: string;
  entidadeTipo: "paciente" | "solicitacao";
  entidadeId: string;
  acao: string;
  detalhes: string;
  usuarioId: string;
  usuarioNome: string;
  dataHora: string; // DD/MM/AAAA HH:mm:ss
}

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  perfil: PerfilAcesso;
}

export interface MetricasDashboard {
  totalPacientes: number;
  totalSolicitacoes: number;
  solicitacoesAtivas: number;
  porStatus: Record<StatusSolicitacao, number>;
  pacientesComPrioridade: number;
}

export const STATUS_LABELS: Record<StatusSolicitacao, string> = {
  cadastrado: "Cadastrado",
  aguardando_sms: "Aguardando SMS",
  aprovado_sms: "Aprovado SMS",
  negado_sms: "Negado SMS",
  aguardando_ses: "Aguardando SES",
  autorizado_agendamento: "Autorizado p/ Agendamento",
};

export const STATUS_COLORS: Record<StatusSolicitacao, string> = {
  cadastrado: "bg-status-cadastrado",
  aguardando_sms: "bg-status-aguardando-sms",
  aprovado_sms: "bg-status-aprovado",
  negado_sms: "bg-status-negado",
  aguardando_ses: "bg-status-aguardando-ses",
  autorizado_agendamento: "bg-status-autorizado",
};

export const PRIORIDADE_LABELS: Record<Prioridade, string> = {
  normal: "Normal",
  urgente: "Urgente",
  emergencia: "Emergência",
};
