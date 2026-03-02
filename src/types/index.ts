// Tipos do S.G.C - Sistema de Gestão de Cirurgias

export type PerfilAcesso = "administrativo" | "coordenacao" | "enfermeiro_gestor";

export type StatusSolicitacao =
  | "CADASTRADOS"
  | "AGUARDA_RETORNO_SMS"
  | "RETORNO_AMBULATORIO"
  | "RETORNO_INVESTIGACAO"
  | "NEGADOS_SMS"
  | "AGUARDA_RETORNO_SES"
  | "NEGADOS_SES"
  | "AUTORIZADOS_SES";

export type Prioridade = "normal" | "urgente" | "emergencia";

export interface Paciente {
  id: string;
  nomeCompleto: string;
  cns: string;
  cidadeResidencia: string;
  dataNascimento: string; // DD/MM/AAAA
  nomeMae: string;
  criadoEm: string; // DD/MM/AAAA HH:mm:ss
  atualizadoEm: string;
}

export interface Solicitacao {
  id: string;
  pacienteId: string;
  pacienteNome: string;
  origem: string;
  dataSolicitacao: string;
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

export const STATUS_LABELS: Record<StatusSolicitacao, string> = {
  CADASTRADOS: "Cadastrados",
  AGUARDA_RETORNO_SMS: "Aguarda Retorno SMS",
  RETORNO_AMBULATORIO: "Retorno Ambulatório",
  RETORNO_INVESTIGACAO: "Retorno Investigação",
  NEGADOS_SMS: "Negados SMS",
  AGUARDA_RETORNO_SES: "Aguarda Retorno SES",
  NEGADOS_SES: "Negados SES",
  AUTORIZADOS_SES: "Autorizados SES",
};

export const STATUS_DESCRICOES: Record<StatusSolicitacao, string> = {
  CADASTRADOS: "Pacientes cadastrados sem solicitações ativas",
  AGUARDA_RETORNO_SMS: "Aguardando devolutiva da SMS",
  RETORNO_AMBULATORIO: "Pendências a resolver no ambulatório",
  RETORNO_INVESTIGACAO: "Divergência de dados para resolução interna",
  NEGADOS_SMS: "Negados pela SMS",
  AGUARDA_RETORNO_SES: "Aprovados SMS, aguardando autorização SES",
  NEGADOS_SES: "Negados pela SES",
  AUTORIZADOS_SES: "Prontos para distribuição e marcação cirúrgica",
};

export const STATUS_ORDER: StatusSolicitacao[] = [
  "CADASTRADOS",
  "AGUARDA_RETORNO_SMS",
  "RETORNO_AMBULATORIO",
  "RETORNO_INVESTIGACAO",
  "NEGADOS_SMS",
  "AGUARDA_RETORNO_SES",
  "NEGADOS_SES",
  "AUTORIZADOS_SES",
];

export const PRIORIDADE_LABELS: Record<Prioridade, string> = {
  normal: "Normal",
  urgente: "Urgente",
  emergencia: "Emergência",
};
