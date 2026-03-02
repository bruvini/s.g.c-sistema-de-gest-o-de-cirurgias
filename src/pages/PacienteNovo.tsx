import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import AppLayout from "@/components/AppLayout";
import { cadastrarPaciente } from "@/hooks/useFirestore";
import { toast } from "sonner";

const pacienteSchema = z.object({
  nomeCompleto: z.string().trim().min(3, "Nome deve ter pelo menos 3 caracteres").max(200, "Nome muito longo"),
  cns: z.string().trim().regex(/^\d{15}$/, "CNS deve conter exatamente 15 dígitos numéricos"),
  cidadeResidencia: z.string().trim().min(2, "Cidade é obrigatória").max(100, "Nome da cidade muito longo"),
  dataNascimento: z.string().trim().regex(/^\d{2}\/\d{2}\/\d{4}$/, "Data deve estar no formato DD/MM/AAAA"),
  nomeMae: z.string().trim().min(3, "Nome da mãe deve ter pelo menos 3 caracteres").max(200, "Nome muito longo"),
});

type FormData = z.infer<typeof pacienteSchema>;

const PacienteNovo = () => {
  const navigate = useNavigate();
  const [salvando, setSalvando] = useState(false);
  const [erros, setErros] = useState<Partial<Record<keyof FormData, string>>>({});
  const [form, setForm] = useState<FormData>({
    nomeCompleto: "",
    cns: "",
    cidadeResidencia: "",
    dataNascimento: "",
    nomeMae: "",
  });

  const handleChange = (campo: keyof FormData, valor: string) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    if (erros[campo]) {
      setErros((prev) => ({ ...prev, [campo]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErros({});

    const resultado = pacienteSchema.safeParse(form);
    if (!resultado.success) {
      const fieldErrors: Partial<Record<keyof FormData, string>> = {};
      resultado.error.errors.forEach((err) => {
        const field = err.path[0] as keyof FormData;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErros(fieldErrors);
      return;
    }

    setSalvando(true);
    try {
      await cadastrarPaciente(resultado.data as { nomeCompleto: string; cns: string; cidadeResidencia: string; dataNascimento: string; nomeMae: string });
      toast.success("Paciente cadastrado com sucesso!");
      navigate("/pacientes");
    } catch (error) {
      console.error("Erro ao cadastrar paciente:", error);
      toast.error("Erro ao cadastrar paciente. Tente novamente.");
    } finally {
      setSalvando(false);
    }
  };

  return (
    <AppLayout>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground tracking-tight">Novo Paciente</h2>
        <p className="text-sm text-muted-foreground mt-1">Cadastre um novo paciente no sistema</p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-2xl">
        <div className="bg-card rounded-lg border p-6 space-y-5">
          {/* Nome Completo */}
          <div>
            <label htmlFor="nomeCompleto" className="block text-sm font-medium text-foreground mb-1.5">
              Nome Completo *
            </label>
            <input
              id="nomeCompleto"
              type="text"
              value={form.nomeCompleto}
              onChange={(e) => handleChange("nomeCompleto", e.target.value)}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="Nome completo do paciente"
            />
            {erros.nomeCompleto && <p className="text-xs text-destructive mt-1">{erros.nomeCompleto}</p>}
          </div>

          {/* CNS */}
          <div>
            <label htmlFor="cns" className="block text-sm font-medium text-foreground mb-1.5">
              Cartão Nacional de Saúde (CNS) *
            </label>
            <input
              id="cns"
              type="text"
              maxLength={15}
              value={form.cns}
              onChange={(e) => handleChange("cns", e.target.value.replace(/\D/g, ""))}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="000000000000000"
            />
            {erros.cns && <p className="text-xs text-destructive mt-1">{erros.cns}</p>}
          </div>

          {/* Cidade */}
          <div>
            <label htmlFor="cidadeResidencia" className="block text-sm font-medium text-foreground mb-1.5">
              Cidade de Residência *
            </label>
            <input
              id="cidadeResidencia"
              type="text"
              value={form.cidadeResidencia}
              onChange={(e) => handleChange("cidadeResidencia", e.target.value)}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="Ex: Joinville"
            />
            {erros.cidadeResidencia && <p className="text-xs text-destructive mt-1">{erros.cidadeResidencia}</p>}
          </div>

          {/* Data de Nascimento */}
          <div>
            <label htmlFor="dataNascimento" className="block text-sm font-medium text-foreground mb-1.5">
              Data de Nascimento *
            </label>
            <input
              id="dataNascimento"
              type="text"
              maxLength={10}
              value={form.dataNascimento}
              onChange={(e) => {
                let val = e.target.value.replace(/\D/g, "");
                if (val.length > 2) val = val.slice(0, 2) + "/" + val.slice(2);
                if (val.length > 5) val = val.slice(0, 5) + "/" + val.slice(5);
                handleChange("dataNascimento", val);
              }}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="DD/MM/AAAA"
            />
            {erros.dataNascimento && <p className="text-xs text-destructive mt-1">{erros.dataNascimento}</p>}
          </div>

          {/* Nome da Mãe */}
          <div>
            <label htmlFor="nomeMae" className="block text-sm font-medium text-foreground mb-1.5">
              Nome da Mãe *
            </label>
            <input
              id="nomeMae"
              type="text"
              value={form.nomeMae}
              onChange={(e) => handleChange("nomeMae", e.target.value)}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="Nome completo da mãe"
            />
            {erros.nomeMae && <p className="text-xs text-destructive mt-1">{erros.nomeMae}</p>}
          </div>

          {/* Botões */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={salvando}
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {salvando ? "Salvando..." : "Cadastrar Paciente"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/pacientes")}
              className="inline-flex items-center justify-center rounded-md border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      </form>
    </AppLayout>
  );
};

export default PacienteNovo;
