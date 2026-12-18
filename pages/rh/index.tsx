import React, { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";
import { motion, useReducedMotion } from "framer-motion";
import RHLayout from "@/components/RHLayout";
import WelcomeAnimation from "@/components/WelcomeAnimation";
import { Briefcase, Users, TrendingUp, Mail, Phone, Calendar, LayoutDashboard, ArrowRight } from "@/components/rh-icons";
import Link from "next/link";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Table, TableContainer, TD, TH, THead, TR } from "@/components/ui/Table";
import { rhDisplayName } from "@/lib/rh-display-name";
import { readRhTokenIdentity } from "@/lib/rh-token";

type Metrics = {
  vagas_abertas: number;
  total_candidatos: number;
  candidatos_hoje: number;
};

type Candidato = {
  id: number;
  nome: string;
  email: string;
  telefone?: string;
  vaga_titulo?: string;
  vaga_id: number;
  data_cadastro?: string;
  status: string;
};

export default function RHDashboard() {
  const reduceMotion = useReducedMotion();
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [recentCandidatos, setRecentCandidatos] = useState<Candidato[]>([]);
  const [showWelcome, setShowWelcome] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("rh_token") || undefined : undefined;
    
    // Verificar se é o primeiro acesso dos usuários especiais
    if (typeof window !== "undefined") {
      const welcomeCount = parseInt(localStorage.getItem("rh_welcome_count") || "0");
      const storedEmail = localStorage.getItem("rh_user_email");
      
      // Emails dos usuários que devem ver a animação
      const specialUsers = [
        "rh@fgservices.com.br",
        "rh-2@fgservices.com.br",
        "rh-3@fgservices.com.br",
        "gestaorh@fgservices.com.br"
      ];
      
      // Pegar nome do usuário do token JWT
      if (token) {
        try {
          const payload = readRhTokenIdentity(token);
          const email = payload.email || storedEmail || "";
          const nome = payload.nome || "Usuário";
          
          setUserEmail(email);
          setUserName(rhDisplayName(nome));
          localStorage.setItem("rh_user_email", email);
          
          // Animação de boas-vindas desabilitada
          // Se é usuário especial e viu menos de 5 vezes
          // if (welcomeCount < 5 && specialUsers.includes(email)) {
          //   setShowWelcome(true);
          //   // Incrementar contador
          //   localStorage.setItem("rh_welcome_count", String(welcomeCount + 1));
          // }
        } catch (err) {
          console.error("Erro ao decodificar token:", err);
        }
      }
    }
    
    apiGet<Metrics>("/metrics", token).then(setMetrics).catch(() => setMetrics({ vagas_abertas: 0, total_candidatos: 0, candidatos_hoje: 0 }));
    
    // Carregar últimos 5 candidatos
    apiGet<Candidato[]>("/candidatos", token).then((data) => {
      setRecentCandidatos(data.slice(0, 5));
    }).catch(() => setRecentCandidatos([]));
  }, []);

  const handleCloseWelcome = () => {
    setShowWelcome(false);
  };

  const cards = [
    { 
      label: "Vagas Abertas", 
      value: metrics?.vagas_abertas ?? "--",
      icon: Briefcase,
      color: "from-[#354A80] to-[#1f2937]",
      bgColor: "bg-white/70",
      textColor: "text-slate-900",
      borderColor: "border-slate-200"
    },
    { 
      label: "Total de Candidatos", 
      value: metrics?.total_candidatos ?? "--",
      icon: Users,
      color: "from-[#354A80] to-[#1f2937]",
      bgColor: "bg-white/70",
      textColor: "text-slate-900",
      borderColor: "border-slate-200"
    },
    { 
      label: "Candidatos Hoje", 
      value: metrics?.candidatos_hoje ?? "--",
      icon: TrendingUp,
      color: "from-[#354A80] to-[#1f2937]",
      bgColor: "bg-white/70",
      textColor: "text-slate-900",
      borderColor: "border-slate-200"
    },
  ];

  return (
    <RHLayout>
      {/* Animação de Boas-Vindas */}
      {showWelcome && (
        <WelcomeAnimation 
          userName={userName}
          userEmail={userEmail}
          onClose={handleCloseWelcome}
        />
      )}

      <div className="rh-dashboard space-y-12">
        <SectionTitle
          title="Visão geral"
          subtitle="Acompanhe vagas e candidaturas em um só lugar."
          icon={<LayoutDashboard className="h-5 w-5" />}
          right={
            <div className="rh-dashboard-actions">
              <Link href="/rh/vagas" className="rh-action-primary">
                <Briefcase size={16} />
                Nova vaga
              </Link>
              <Link href="/rh/candidatos" className="rh-action-secondary">
                <Users size={16} />
                Ver candidatos
              </Link>
            </div>
          }
        />

        {new Date().getMonth() === 11 && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rh-seasonal-welcome"
          >
            <div className="rh-seasonal-welcome-content">
              <div>
                <span className="rh-seasonal-eyebrow">DEZEMBRO NO RH</span>
                <h2>Bem-vindo, {userName || "equipe RH"}.</h2>
                <p>Um novo encontro pode começar em cada candidatura. <strong>Boas festas!</strong></p>
              </div>
              <span className="rh-seasonal-welcome-art" aria-hidden="true">Novos caminhos,<br />novas histórias.</span>
            </div>
          </motion.div>
        )}

        {/* Métricas */}
        <div className="rh-metrics-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <motion.div 
              key={i} 
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : i * 0.1 }}
            >
              <Card className="rh-metric-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <card.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <CardDescription>{card.label}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-neutral-900">{card.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Últimas candidaturas */}
        <Card className="rh-activity-card">
          <CardHeader>
            <div className="flex items-center justify-between gap-4">
              <div>
                <CardTitle>Últimas candidaturas</CardTitle>
                <CardDescription>Os 5 registros mais recentes</CardDescription>
              </div>
              <Link href="/rh/candidatos" className="rh-text-link">
                Ver todos <ArrowRight size={16} />
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentCandidatos.length === 0 ? (
              <div className="py-10 text-center text-sm text-neutral-500">
                Nenhuma candidatura recente
              </div>
            ) : (
              <div className="overflow-x-auto">
                <TableContainer className="shadow-none border border-neutral-200/70">
                  <Table>
                    <THead>
                      <TR className="hover:bg-transparent">
                        <TH>Candidato</TH>
                        <TH>Vaga</TH>
                        <TH>Status</TH>
                        <TH className="text-right">Ações</TH>
                      </TR>
                    </THead>
                    <tbody>
                      {recentCandidatos.map((c) => (
                        <TR key={c.id}>
                          <TD>
                            <div className="font-semibold text-neutral-900">{c.nome}</div>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                              <Mail className="h-3.5 w-3.5" /> {c.email}
                              {c.telefone ? (
                                <>
                                  <span className="mx-1 text-neutral-300">•</span>
                                  <Phone className="h-3.5 w-3.5" /> {c.telefone}
                                </>
                              ) : null}
                              {c.data_cadastro ? (
                                <>
                                  <span className="mx-1 text-neutral-300">•</span>
                                  <Calendar className="h-3.5 w-3.5" />{" "}
                                  {new Date(c.data_cadastro).toLocaleDateString("pt-BR")}
                                </>
                              ) : null}
                            </div>
                          </TD>
                          <TD>{c.vaga_titulo || "—"}</TD>
                          <TD>
                            {c.status === "novo" ? <Badge tone="primary">Novo</Badge> : <Badge>{c.status}</Badge>}
                          </TD>
                          <TD className="text-right">
                            <Link href={`/rh/candidatos/${c.vaga_id}`}>
                              <Button variant="outline" tone="primary">
                                Ver Kanban
                              </Button>
                            </Link>
                          </TD>
                        </TR>
                      ))}
                    </tbody>
                  </Table>
                </TableContainer>
              </div>
            )}
          </CardContent>
        </Card>

      </div>
    </RHLayout>
  );
}
