import { Paciente, Solicitacao, RegistroAuditoria, MetricasDashboard } from "@/types";

export const pacientesMock: Paciente[] = [
  { id: "p1", nomeCompleto: "Maria Aparecida dos Santos", cns: "898001234567890", cidadeResidencia: "Joinville", dataNascimento: "15/03/1965", nomeMae: "Ana Maria dos Santos", criadoEm: "01/02/2026 08:30:00", atualizadoEm: "01/02/2026 08:30:00" },
  { id: "p2", nomeCompleto: "João Carlos Ferreira", cns: "898009876543210", cidadeResidencia: "Joinville", dataNascimento: "22/07/1978", nomeMae: "Lúcia Ferreira", criadoEm: "03/02/2026 10:15:00", atualizadoEm: "05/02/2026 14:22:00" },
  { id: "p3", nomeCompleto: "Ana Paula Oliveira", cns: "898005678901234", cidadeResidencia: "Araquari", dataNascimento: "10/11/1990", nomeMae: "Rosa Oliveira", criadoEm: "05/02/2026 09:00:00", atualizadoEm: "10/02/2026 11:45:00" },
  { id: "p4", nomeCompleto: "Carlos Eduardo Lima", cns: "898003456789012", cidadeResidencia: "Joinville", dataNascimento: "30/05/1955", nomeMae: "Teresa Lima", criadoEm: "08/02/2026 14:20:00", atualizadoEm: "15/02/2026 09:10:00" },
  { id: "p5", nomeCompleto: "Fernanda Souza Martins", cns: "898007890123456", cidadeResidencia: "Joinville", dataNascimento: "18/09/1982", nomeMae: "Sandra Souza", criadoEm: "10/02/2026 07:45:00", atualizadoEm: "10/02/2026 07:45:00" },
  { id: "p6", nomeCompleto: "Roberto Almeida Neto", cns: "898002345678901", cidadeResidencia: "São Francisco do Sul", dataNascimento: "05/01/1970", nomeMae: "Ivone Almeida", criadoEm: "12/02/2026 11:30:00", atualizadoEm: "20/02/2026 16:00:00" },
];

export const solicitacoesMock: Solicitacao[] = [
  { id: "s1", pacienteId: "p1", pacienteNome: "Maria Aparecida dos Santos", origem: "Ambulatório HMSJ", dataSolicitacao: "01/02/2026", numeroAtendimentoAmbulatorial: "AMB-2026-0042", numeroProntuarioMVPEP: "MV-98765", numeroProcedimentoSIGTAP: "04.08.05.002-8", descricaoProcedimento: "Colecistectomia Videolaparoscópica", cid10: "K80.2", medicoSolicitante: "Dr. Ricardo Mendes", especialidade: "Cirurgia Geral", prioridade: "normal", status: "aprovado_sms", numeroSISREG: "SR-2026-1234", criadoEm: "01/02/2026 08:30:00", atualizadoEm: "15/02/2026 10:20:00" },
  { id: "s2", pacienteId: "p2", pacienteNome: "João Carlos Ferreira", origem: "UPA Norte", dataSolicitacao: "03/02/2026", numeroAtendimentoAmbulatorial: "AMB-2026-0089", numeroProntuarioMVPEP: "MV-45678", numeroProcedimentoSIGTAP: "04.07.02.003-1", descricaoProcedimento: "Herniorrafia Inguinal", cid10: "K40.9", medicoSolicitante: "Dra. Camila Lopes", especialidade: "Cirurgia Geral", prioridade: "urgente", motivoPrioridade: "Paciente com hérnia encarcerada recorrente", status: "aguardando_ses", criadoEm: "03/02/2026 10:15:00", atualizadoEm: "20/02/2026 08:45:00" },
  { id: "s3", pacienteId: "p3", pacienteNome: "Ana Paula Oliveira", origem: "Ambulatório HMSJ", dataSolicitacao: "05/02/2026", numeroAtendimentoAmbulatorial: "AMB-2026-0112", numeroProntuarioMVPEP: "MV-11234", numeroProcedimentoSIGTAP: "04.05.04.001-7", descricaoProcedimento: "Artroscopia de Joelho", cid10: "M23.5", medicoSolicitante: "Dr. Fernando Ramos", especialidade: "Ortopedia", prioridade: "normal", status: "aguardando_sms", criadoEm: "05/02/2026 09:00:00", atualizadoEm: "05/02/2026 09:00:00" },
  { id: "s4", pacienteId: "p4", pacienteNome: "Carlos Eduardo Lima", origem: "UBS Centro", dataSolicitacao: "08/02/2026", numeroAtendimentoAmbulatorial: "AMB-2026-0145", numeroProntuarioMVPEP: "MV-78901", numeroProcedimentoSIGTAP: "04.06.02.001-0", descricaoProcedimento: "Facoemulsificação com Implante de LIO", cid10: "H25.1", medicoSolicitante: "Dr. Paulo Henrique Vieira", especialidade: "Oftalmologia", prioridade: "urgente", motivoPrioridade: "Catarata madura com risco de complicação", status: "autorizado_agendamento", criadoEm: "08/02/2026 14:20:00", atualizadoEm: "25/02/2026 11:30:00" },
  { id: "s5", pacienteId: "p5", pacienteNome: "Fernanda Souza Martins", origem: "Ambulatório HMSJ", dataSolicitacao: "10/02/2026", numeroAtendimentoAmbulatorial: "AMB-2026-0178", numeroProntuarioMVPEP: "MV-55432", numeroProcedimentoSIGTAP: "04.09.01.003-5", descricaoProcedimento: "Histerectomia Total Abdominal", cid10: "D25.9", medicoSolicitante: "Dra. Juliana Cardoso", especialidade: "Ginecologia", prioridade: "normal", status: "cadastrado", criadoEm: "10/02/2026 07:45:00", atualizadoEm: "10/02/2026 07:45:00" },
  { id: "s6", pacienteId: "p6", pacienteNome: "Roberto Almeida Neto", origem: "UPA Sul", dataSolicitacao: "12/02/2026", numeroAtendimentoAmbulatorial: "AMB-2026-0201", numeroProntuarioMVPEP: "MV-33210", numeroProcedimentoSIGTAP: "04.08.05.002-8", descricaoProcedimento: "Colecistectomia Videolaparoscópica", cid10: "K80.1", medicoSolicitante: "Dr. Ricardo Mendes", especialidade: "Cirurgia Geral", prioridade: "emergencia", motivoPrioridade: "Colecistite aguda com sepse", status: "negado_sms", criadoEm: "12/02/2026 11:30:00", atualizadoEm: "18/02/2026 15:40:00" },
  { id: "s7", pacienteId: "p1", pacienteNome: "Maria Aparecida dos Santos", origem: "Ambulatório HMSJ", dataSolicitacao: "20/02/2026", numeroAtendimentoAmbulatorial: "AMB-2026-0256", numeroProntuarioMVPEP: "MV-98765", numeroProcedimentoSIGTAP: "04.12.01.001-5", descricaoProcedimento: "Tireoidectomia Total", cid10: "E04.2", medicoSolicitante: "Dr. André Nogueira", especialidade: "Cirurgia de Cabeça e Pescoço", prioridade: "normal", status: "cadastrado", criadoEm: "20/02/2026 09:15:00", atualizadoEm: "20/02/2026 09:15:00" },
];

export const auditoriaMock: RegistroAuditoria[] = [
  { id: "a1", entidadeTipo: "paciente", entidadeId: "p1", acao: "CRIAÇÃO", detalhes: "Paciente cadastrado no sistema", usuarioId: "u1", usuarioNome: "Ana Silva", dataHora: "01/02/2026 08:30:00" },
  { id: "a2", entidadeTipo: "solicitacao", entidadeId: "s1", acao: "CRIAÇÃO", detalhes: "Solicitação de cirurgia criada - Colecistectomia", usuarioId: "u1", usuarioNome: "Ana Silva", dataHora: "01/02/2026 08:35:00" },
  { id: "a3", entidadeTipo: "solicitacao", entidadeId: "s1", acao: "ALTERAÇÃO_STATUS", detalhes: "Status alterado de 'Cadastrado' para 'Aguardando SMS'", usuarioId: "u2", usuarioNome: "Carlos Pereira", dataHora: "05/02/2026 14:10:00" },
  { id: "a4", entidadeTipo: "solicitacao", entidadeId: "s1", acao: "ALTERAÇÃO_STATUS", detalhes: "Status alterado de 'Aguardando SMS' para 'Aprovado SMS' - SISREG: SR-2026-1234", usuarioId: "u2", usuarioNome: "Carlos Pereira", dataHora: "15/02/2026 10:20:00" },
  { id: "a5", entidadeTipo: "solicitacao", entidadeId: "s4", acao: "ALTERAÇÃO_STATUS", detalhes: "Status alterado para 'Autorizado para Agendamento'", usuarioId: "u3", usuarioNome: "Enfª. Beatriz Costa", dataHora: "25/02/2026 11:30:00" },
];

export function calcularMetricas(): MetricasDashboard {
  const totalPacientes = pacientesMock.length;
  const totalSolicitacoes = solicitacoesMock.length;

  const statusAtivos: string[] = ["cadastrado", "aguardando_sms", "aprovado_sms", "aguardando_ses", "autorizado_agendamento"];
  const solicitacoesAtivas = solicitacoesMock.filter((s) => statusAtivos.includes(s.status)).length;

  const porStatus = solicitacoesMock.reduce(
    (acc, s) => {
      acc[s.status] = (acc[s.status] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  ) as Record<string, number>;

  const pacientesComPrioridade = solicitacoesMock.filter((s) => s.prioridade !== "normal").length;

  return {
    totalPacientes,
    totalSolicitacoes,
    solicitacoesAtivas,
    porStatus: {
      cadastrado: porStatus["cadastrado"] || 0,
      aguardando_sms: porStatus["aguardando_sms"] || 0,
      aprovado_sms: porStatus["aprovado_sms"] || 0,
      negado_sms: porStatus["negado_sms"] || 0,
      aguardando_ses: porStatus["aguardando_ses"] || 0,
      autorizado_agendamento: porStatus["autorizado_agendamento"] || 0,
    },
    pacientesComPrioridade,
  };
}
