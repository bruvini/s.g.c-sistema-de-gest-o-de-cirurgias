import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logoPrefeitura from "@/assets/logo-prefeitura.png";
import {
  IconDashboard,
  IconPacientes,
  IconSolicitacoes,
  IconAuditoria,
  IconMenu,
  IconFechar,
} from "@/components/icons/SvgIcons";

const menuItems = [
  { path: "/", label: "Dashboard", icon: IconDashboard },
  { path: "/pacientes", label: "Pacientes", icon: IconPacientes },
  { path: "/solicitacoes", label: "Solicitações", icon: IconSolicitacoes },
  { path: "/auditoria", label: "Auditoria", icon: IconAuditoria },
];

const AppSidebar = () => {
  const location = useLocation();
  const [aberto, setAberto] = useState(false);

  return (
    <>
      {/* Botão mobile */}
      <button
        onClick={() => setAberto(true)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-md bg-primary text-primary-foreground"
        aria-label="Abrir menu"
      >
        <IconMenu />
      </button>

      {/* Overlay mobile */}
      {aberto && (
        <div className="fixed inset-0 z-40 bg-foreground/30 lg:hidden" onClick={() => setAberto(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-sidebar text-sidebar-foreground flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          aberto ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Fechar mobile */}
        <button
          onClick={() => setAberto(false)}
          className="absolute top-4 right-4 lg:hidden text-sidebar-foreground/70 hover:text-sidebar-foreground"
          aria-label="Fechar menu"
        >
          <IconFechar />
        </button>

        {/* Logo e título */}
        <div className="p-5 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <img src={logoPrefeitura} alt="Brasão da Prefeitura de Joinville" className="w-10 h-auto" />
            <div>
              <h1 className="text-sm font-bold text-sidebar-primary leading-tight">S.G.C</h1>
              <p className="text-[10px] text-sidebar-foreground/60 leading-tight">
                Sistema de Gestão de Cirurgias
              </p>
            </div>
          </div>
          <p className="mt-2 text-[10px] text-sidebar-foreground/40">Hospital Municipal São José</p>
        </div>

        {/* Menu */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {menuItems.map((item) => {
            const ativo = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setAberto(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  ativo
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Rodapé */}
        <div className="p-4 border-t border-sidebar-border">
          <p className="text-[10px] text-sidebar-foreground/40 text-center">
            HMSJ • Joinville/SC
          </p>
        </div>
      </aside>
    </>
  );
};

export default AppSidebar;
