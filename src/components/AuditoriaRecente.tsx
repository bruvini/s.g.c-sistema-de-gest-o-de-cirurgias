import { auditoriaMock } from "@/data/mock";
import { IconRelogio } from "./icons/SvgIcons";

const AuditoriaRecente = () => {
  const recentes = [...auditoriaMock].reverse().slice(0, 5);

  return (
    <div className="bg-card rounded-lg border">
      <div className="p-5 border-b">
        <h3 className="text-sm font-semibold text-foreground">Atividade Recente</h3>
      </div>
      <div className="divide-y">
        {recentes.map((r) => (
          <div key={r.id} className="p-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 text-muted-foreground">
                <IconRelogio className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-foreground">{r.detalhes}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-muted-foreground">{r.dataHora}</span>
                  <span className="text-[10px] text-muted-foreground">•</span>
                  <span className="text-[10px] font-medium text-muted-foreground">{r.usuarioNome}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuditoriaRecente;
