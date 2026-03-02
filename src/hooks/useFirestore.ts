import { useState, useEffect, useCallback } from "react";
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  doc,
  getDoc,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Paciente, Solicitacao, RegistroAuditoria, StatusSolicitacao, STATUS_ORDER } from "@/types";

// Formata data no padrão brasileiro com fuso horário de Brasília
function formatarDataBrasilia(date: Date): string {
  return date.toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function formatarApenasData(date: Date): string {
  return date.toLocaleDateString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function converterTimestamp(val: unknown): string {
  if (!val) return "";
  if (val instanceof Timestamp) {
    return formatarDataBrasilia(val.toDate());
  }
  if (typeof val === "string") return val;
  return String(val);
}

function converterTimestampData(val: unknown): string {
  if (!val) return "";
  if (val instanceof Timestamp) {
    return formatarApenasData(val.toDate());
  }
  if (typeof val === "string") return val;
  return String(val);
}

// Hook para listar pacientes em tempo real
export function usePacientes() {
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, "pacientes"), orderBy("criadoEm", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const dados = snapshot.docs.map((doc) => {
          const d = doc.data();
          return {
            id: doc.id,
            nomeCompleto: d.nomeCompleto || "",
            cns: d.cns || "",
            cidadeResidencia: d.cidadeResidencia || "",
            dataNascimento: converterTimestampData(d.dataNascimento),
            nomeMae: d.nomeMae || "",
            criadoEm: converterTimestamp(d.criadoEm),
            atualizadoEm: converterTimestamp(d.atualizadoEm),
          } as Paciente;
        });
        setPacientes(dados);
        setCarregando(false);
      },
      (error) => {
        console.error("Erro ao carregar pacientes:", error);
        setErro("Erro ao carregar pacientes. Tente novamente.");
        setCarregando(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { pacientes, carregando, erro };
}

// Hook para listar solicitações em tempo real
export function useSolicitacoes() {
  const [solicitacoes, setSolicitacoes] = useState<Solicitacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, "solicitacoes"), orderBy("criadoEm", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const dados = snapshot.docs.map((doc) => {
          const d = doc.data();
          return {
            id: doc.id,
            pacienteId: d.pacienteId || "",
            pacienteNome: d.pacienteNome || "",
            origem: d.origem || "",
            dataSolicitacao: converterTimestampData(d.dataSolicitacao),
            numeroAtendimentoAmbulatorial: d.numeroAtendimentoAmbulatorial || "",
            numeroProntuarioMVPEP: d.numeroProntuarioMVPEP || "",
            numeroProcedimentoSIGTAP: d.numeroProcedimentoSIGTAP || "",
            descricaoProcedimento: d.descricaoProcedimento || "",
            cid10: d.cid10 || "",
            medicoSolicitante: d.medicoSolicitante || "",
            especialidade: d.especialidade || "",
            prioridade: d.prioridade || "normal",
            motivoPrioridade: d.motivoPrioridade || "",
            status: d.status || "CADASTRADOS",
            numeroSISREG: d.numeroSISREG || "",
            criadoEm: converterTimestamp(d.criadoEm),
            atualizadoEm: converterTimestamp(d.atualizadoEm),
          } as Solicitacao;
        });
        setSolicitacoes(dados);
        setCarregando(false);
      },
      (error) => {
        console.error("Erro ao carregar solicitações:", error);
        setErro("Erro ao carregar solicitações. Tente novamente.");
        setCarregando(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { solicitacoes, carregando, erro };
}

// Hook para auditoria de uma entidade
export function useAuditoria(entidadeId?: string) {
  const [registros, setRegistros] = useState<RegistroAuditoria[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (!entidadeId) {
      setRegistros([]);
      setCarregando(false);
      return;
    }

    const q = query(
      collection(db, "auditoria"),
      where("entidadeId", "==", entidadeId),
      orderBy("dataHora", "desc")
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const dados = snapshot.docs.map((doc) => {
          const d = doc.data();
          return {
            id: doc.id,
            entidadeTipo: d.entidadeTipo || "",
            entidadeId: d.entidadeId || "",
            acao: d.acao || "",
            detalhes: d.detalhes || "",
            usuarioId: d.usuarioId || "sistema",
            usuarioNome: d.usuarioNome || "Sistema",
            dataHora: converterTimestamp(d.dataHora),
          } as RegistroAuditoria;
        });
        setRegistros(dados);
        setCarregando(false);
      },
      (error) => {
        console.error("Erro ao carregar auditoria:", error);
        setCarregando(false);
      }
    );
    return () => unsubscribe();
  }, [entidadeId]);

  return { registros, carregando };
}

// Hook para auditoria recente (global)
export function useAuditoriaRecente(limite = 10) {
  const [registros, setRegistros] = useState<RegistroAuditoria[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "auditoria"), orderBy("dataHora", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const dados = snapshot.docs.slice(0, limite).map((doc) => {
          const d = doc.data();
          return {
            id: doc.id,
            entidadeTipo: d.entidadeTipo || "",
            entidadeId: d.entidadeId || "",
            acao: d.acao || "",
            detalhes: d.detalhes || "",
            usuarioId: d.usuarioId || "sistema",
            usuarioNome: d.usuarioNome || "Sistema",
            dataHora: converterTimestamp(d.dataHora),
          } as RegistroAuditoria;
        });
        setRegistros(dados);
        setCarregando(false);
      },
      (error) => {
        console.error("Erro ao carregar auditoria recente:", error);
        setCarregando(false);
      }
    );
    return () => unsubscribe();
  }, [limite]);

  return { registros, carregando };
}

// Criar log de auditoria
export async function criarLogAuditoria(dados: {
  entidadeTipo: "paciente" | "solicitacao";
  entidadeId: string;
  acao: string;
  detalhes: string;
  usuarioNome?: string;
}) {
  await addDoc(collection(db, "auditoria"), {
    ...dados,
    usuarioId: "sistema",
    usuarioNome: dados.usuarioNome || "Sistema",
    dataHora: Timestamp.now(),
  });
}

// Cadastrar paciente
export async function cadastrarPaciente(dados: {
  nomeCompleto: string;
  cns: string;
  cidadeResidencia: string;
  dataNascimento: string;
  nomeMae: string;
}): Promise<string> {
  const agora = Timestamp.now();
  const docRef = await addDoc(collection(db, "pacientes"), {
    nomeCompleto: dados.nomeCompleto.trim(),
    cns: dados.cns.trim(),
    cidadeResidencia: dados.cidadeResidencia.trim(),
    dataNascimento: dados.dataNascimento,
    nomeMae: dados.nomeMae.trim(),
    criadoEm: agora,
    atualizadoEm: agora,
  });

  await criarLogAuditoria({
    entidadeTipo: "paciente",
    entidadeId: docRef.id,
    acao: "CRIAÇÃO",
    detalhes: `Paciente "${dados.nomeCompleto.trim()}" cadastrado no sistema`,
  });

  return docRef.id;
}

// Buscar paciente por ID
export async function buscarPaciente(id: string): Promise<Paciente | null> {
  const docSnap = await getDoc(doc(db, "pacientes", id));
  if (!docSnap.exists()) return null;
  const d = docSnap.data();
  return {
    id: docSnap.id,
    nomeCompleto: d.nomeCompleto || "",
    cns: d.cns || "",
    cidadeResidencia: d.cidadeResidencia || "",
    dataNascimento: converterTimestampData(d.dataNascimento),
    nomeMae: d.nomeMae || "",
    criadoEm: converterTimestamp(d.criadoEm),
    atualizadoEm: converterTimestamp(d.atualizadoEm),
  };
}
