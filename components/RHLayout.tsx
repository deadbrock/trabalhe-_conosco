import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import {
  BarChart2,
  Briefcase,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Settings,
  Shield,
  Star,
  UserX,
  Users,
  X,
} from "@/components/rh-icons";
import { useTheme } from "@/context/ThemeContext";
import { ThemeToggleCompact } from "./ThemeToggle";
import NotificationCenter from "./NotificationCenter";

const navigation = [
  {
    label: "Visão geral",
    links: [
      { href: "/rh", label: "Dashboard", icon: LayoutDashboard },
      { href: "/rh/vagas", label: "Vagas", icon: Briefcase },
    ],
  },
  {
    label: "Pessoas",
    links: [
      { href: "/rh/candidatos", label: "Candidatos", icon: Users },
      { href: "/rh/candidatos/reprovados", label: "Reprovados", icon: UserX },
      { href: "/rh/banco-talentos", label: "Banco de talentos", icon: Star },
      { href: "/rh/documentos", label: "Documentos", icon: FileText },
    ],
  },
  {
    label: "Ferramentas",
    links: [
      { href: "/rh/comunicacao", label: "Comunicação", icon: MessageCircle },
      { href: "/rh/lgpd-solicitacoes", label: "LGPD", icon: Shield },
      { href: "/rh/estatisticas", label: "Estatísticas", icon: BarChart2 },
      { href: "/rh/configuracoes", label: "Configurações", icon: Settings },
    ],
  },
];

export default function RHLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isFeminine } = useTheme();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDecember, setIsDecember] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsDecember(new Date().getMonth() === 11);
    if (!localStorage.getItem("rh_token")) {
      router.replace("/rh/login");
    } else {
      setIsAuthenticated(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    closeButton.current?.focus();
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [isMobileMenuOpen]);

  const closeMenu = () => setIsMobileMenuOpen(false);
  const handleLogout = () => {
    localStorage.removeItem("rh_token");
    router.push("/rh/login");
  };

  if (!isAuthenticated) return null;

  const currentLink = navigation.flatMap((group) => group.links).find((link) => {
    if (router.pathname === link.href) return true;
    return link.href === "/rh/candidatos" &&
      router.pathname.startsWith("/rh/candidatos/") &&
      router.pathname !== "/rh/candidatos/reprovados";
  });
  const currentPage = currentLink?.label ?? "Painel RH";

  return (
    <div className={`rh-panel rh-workspace ${isDecember && !isFeminine ? "rh-seasonal" : ""}`}>
      {isMobileMenuOpen && (
        <button
          type="button"
          className="rh-sidebar-backdrop"
          aria-label="Fechar navegação"
          onClick={closeMenu}
        />
      )}

      <aside id="rh-sidebar" className={`rh-sidebar ${isMobileMenuOpen ? "is-open" : ""}`} aria-label="Navegação do painel RH">
        <div className="rh-sidebar-heading">
          <Link href="/rh" className="rh-sidebar-brand" onClick={closeMenu}>
            <Image src="/fg-logo.jpg" alt="" width={46} height={46} className="rh-brand-mark" />
            <span>
              <strong>Trabalhe Conosco</strong>
              <small>Gestão de talentos</small>
            </span>
          </Link>
          <button
            ref={closeButton}
            type="button"
            className="rh-sidebar-close"
            onClick={closeMenu}
            aria-label="Fechar menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="rh-sidebar-nav" aria-label="Seções do painel">
          {navigation.map((group) => (
            <div className="rh-nav-group" key={group.label}>
              <span className="rh-nav-group-label">{group.label}</span>
              {group.links.map((link) => {
                const active = currentLink?.href === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={`rh-sidebar-link ${active ? "is-active" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    <link.icon size={18} strokeWidth={1.8} aria-hidden="true" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="rh-sidebar-bottom">
          {isDecember && !isFeminine && (
            <div className="rh-holiday-note">
              <span>DEZEMBRO NO RH</span>
              <p>Boas festas e bons encontros.</p>
            </div>
          )}
          <button type="button" className="rh-sidebar-logout" onClick={handleLogout}>
            <LogOut size={18} aria-hidden="true" />
            Sair do painel
          </button>
        </div>
      </aside>

      <div className="rh-main-column">
        <header className="rh-topbar">
          <div className="rh-topbar-leading">
            <button
              ref={menuButton}
              type="button"
              className="rh-menu-toggle"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Abrir menu"
              aria-controls="rh-sidebar"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu size={21} />
            </button>
            <div className="rh-topbar-location">
              <span>PAINEL DE RECRUTAMENTO</span>
              <strong>{currentPage}</strong>
            </div>
          </div>
          <div className="rh-topbar-actions">
            <span className="rh-topbar-team">Equipe RH</span>
            <ThemeToggleCompact />
            <NotificationCenter />
          </div>
        </header>

        <main className="rh-container rh-workspace-content">{children}</main>
        <footer className="rh-workspace-footer">
          <span>FG Services · Gestão de talentos</span>
          <span>© {new Date().getFullYear()} Aestron</span>
        </footer>
      </div>
    </div>
  );
}
