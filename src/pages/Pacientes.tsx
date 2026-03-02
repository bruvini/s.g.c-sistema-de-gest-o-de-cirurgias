import { Link } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { usePacientes } from "@/hooks/useFirestore";
import EstadoVazio from "@/components/EstadoVazio";

const Pacientes = () => {
  const { pacientes, carregando, erro } = usePacientes();

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-foreground tracking-tight">Pacientes</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {carregando ? "Carregando..." : `${pacientes.length} paciente(s) cadastrado(s)`}
          </p>
        </div>
        <Link
          to="/pacientes/novo"
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Novo Paciente
        </Link>
      </div>

      {erro && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-md p-4 mb-6">
          <p className="text-sm text-destructive">{erro}</p>
        </div>
      )}

      {!carregando && pacientes.length === 0 ? (
        <div className="bg-card rounded-lg border">
          <EstadoVazio
            mensagem="Nenhum paciente cadastrado"
            submensagem="Clique em 'Novo Paciente' para começar"
          />
        </div>
      ) : (
        <div className="bg-card rounded-lg border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Nome</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">CNS</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Cidade</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Nascimento</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Cadastrado em</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {pacientes.map((p) => (
                  <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground">{p.nomeCompleto}</td>
                    <td className="px-4 py-3 text-muted-foreground font-mono text-xs">{p.cns}</td>
                    <td className="px-4 py-3 text-muted-foreground">{p.cidadeResidencia}</td>
                    <td className="px-4 py-3 text-muted-foreground">{p.dataNascimento}</td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">{p.criadoEm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AppLayout>
  );
};

export default Pacientes;
