interface EstadoVazioProps {
  mensagem: string;
  submensagem?: string;
}

const EstadoVazio = ({ mensagem, submensagem }: EstadoVazioProps) => (
  <div className="flex flex-col items-center justify-center py-10 px-4">
    <svg className="w-12 h-12 text-muted-foreground/30 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <polyline points="13 2 13 9 20 9" />
      <line x1="9" y1="14" x2="15" y2="14" />
      <line x1="9" y1="18" x2="12" y2="18" />
    </svg>
    <p className="text-sm font-medium text-muted-foreground">{mensagem}</p>
    {submensagem && <p className="text-xs text-muted-foreground/60 mt-1">{submensagem}</p>}
  </div>
);

export default EstadoVazio;
