import { ReactNode } from "react";

interface StatCardProps {
  titulo: string;
  valor: number | string;
  icone: ReactNode;
  descricao?: string;
  destaque?: boolean;
}

const StatCard = ({ titulo, valor, icone, descricao, destaque }: StatCardProps) => {
  return (
    <div
      className={`rounded-lg border p-5 transition-shadow hover:shadow-md ${
        destaque ? "bg-primary text-primary-foreground border-primary" : "bg-card text-card-foreground"
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className={`text-sm font-medium ${destaque ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
          {titulo}
        </span>
        <div className={`${destaque ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          {icone}
        </div>
      </div>
      <div className="text-3xl font-bold tracking-tight">{valor}</div>
      {descricao && (
        <p className={`mt-1 text-xs ${destaque ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
          {descricao}
        </p>
      )}
    </div>
  );
};

export default StatCard;
