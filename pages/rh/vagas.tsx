import React, { useEffect, useMemo, useState } from "react";
import { apiDelete, apiGet, apiPost, apiPut } from "@/lib/api";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import RHLayout from "@/components/RHLayout";
import { Plus, Search, Edit, Trash2, Eye, EyeOff, RefreshCw, MapPin, Briefcase } from "@/components/rh-icons";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";
import { Table, TableContainer, TD, TH, THead, TR } from "@/components/ui/Table";

export type Vaga = {
  id: number;
  titulo: string;
  tipo_contrato: string;
  endereco: string;
  descricao?: string;
  requisitos?: string;
  diferenciais?: string;
  status: string;
  criado_em?: string;
};

export default function RHVagas() {
  const reduceMotion = useReducedMotion();
  const [items, setItems] = useState<Vaga[]>([]);
  const [statusFilter, setStatusFilter] = useState<"ativa" | "inativa" | "all">("all");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Vaga | null>(null);

  const token = typeof window !== "undefined" ? localStorage.getItem("rh_token") || undefined : undefined;

  const load = async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      qs.set("status", statusFilter);
      if (q.trim()) qs.set("q", q.trim());
      const data = await apiGet<Vaga[]>(`/vagas?${qs.toString()}`, token);
      setItems(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload: Partial<Vaga> = {
      titulo: String(formData.get("titulo") || ""),
      tipo_contrato: String(formData.get("tipo_contrato") || ""),
      endereco: String(formData.get("endereco") || ""),
      descricao: String(formData.get("descricao") || ""),
      requisitos: String(formData.get("requisitos") || ""),
      diferenciais: String(formData.get("diferenciais") || ""),
      status: String(formData.get("status") || "ativa"),
    };
    if (editing) {
      await apiPut(`/vagas/${editing.id}`, payload, token);
    } else {
      await apiPost("/vagas", payload, token);
    }
    setModalOpen(false);
    setEditing(null);
    await load();
  };

  const onDelete = async (id: number) => {
    if (!confirm("Excluir esta vaga?")) return;
    await apiDelete(`/vagas/${id}`, token);
    await load();
  };

  const onToggle = async (vaga: Vaga) => {
    const newStatus = vaga.status === "ativa" ? "inativa" : "ativa";
    await apiPut(`/vagas/${vaga.id}`, { status: newStatus }, token);
    await load();
  };

  const filtered = useMemo(() => items, [items]);

  return (
    <RHLayout>
      <div className="rh-vacancies space-y-10">
        <SectionTitle
          title="Vagas"
          subtitle="Gerencie publicações e mantenha as oportunidades atualizadas."
          icon={<Briefcase className="h-5 w-5" />}
          right={
            <Button onClick={() => { setEditing(null); setModalOpen(true); }} gradient>
              <Plus className="h-4 w-4" />
              Nova Vaga
            </Button>
          }
        />

        <section className="rh-vacancies-filters" aria-label="Filtros de vagas">
          <div className="rh-filter-heading">
            <strong>Encontre uma vaga</strong>
            <span>Busque pelo título, endereço ou descrição.</span>
          </div>
          <div className="rh-filter-controls">
              <Input
                aria-label="Buscar vagas por título, endereço ou descrição"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && load()}
                placeholder="Buscar por título, endereço ou descrição…"
                leftIcon={<Search className="h-4 w-4" />}
              />
              <Select
                ariaLabel="Filtrar vagas por status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as "ativa" | "inativa" | "all")}
              >
                <option value="all">Todos os status</option>
                <option value="ativa">Ativas</option>
                <option value="inativa">Inativas</option>
              </Select>
              <Button onClick={load} disabled={loading}>
                {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                {loading ? "Buscando…" : "Buscar"}
              </Button>
          </div>
        </section>

        {/* Lista de Vagas */}
        <div className="rh-vacancies-list bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="rh-vacancies-heading flex items-center justify-between gap-4 px-6 py-4 border-b border-gray-100 bg-gray-50 text-sm font-semibold text-gray-800">
            <span>Vagas cadastradas</span>
            <span>{filtered.length} {filtered.length === 1 ? "vaga encontrada" : "vagas encontradas"}</span>
          </div>
          {filtered.length === 0 ? (
            <div className="p-16 text-center">
              <Briefcase className="w-20 h-20 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-700 text-lg font-semibold mb-2">Nenhuma vaga encontrada</p>
              <p className="text-gray-500 text-sm">
                {q.trim() || statusFilter !== "all"
                  ? "Tente ajustar a busca ou o filtro de status."
                  : "Crie sua primeira vaga clicando em Nova Vaga."}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filtered.map((v, idx) => (
                <motion.div
                  key={v.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: reduceMotion ? 0 : Math.min(idx, 6) * 0.045 }}
                  className="rh-vacancy-row p-6 border-l-4 border-transparent hover:border-secondary hover:bg-gray-50 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-6">
                    <div className="flex-grow min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <h3 className="text-xl font-semibold text-dark">{v.titulo}</h3>
                        <span className={`rh-vacancy-status px-3 py-1 rounded-md text-xs font-bold uppercase ${
                          v.status === 'ativa' 
                            ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' 
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                          {v.status === 'ativa' ? 'Ativa' : 'Inativa'}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                        <span className="flex items-center gap-2 font-medium">
                          <Briefcase className="w-4 h-4 text-secondary" />
                          {v.tipo_contrato}
                        </span>
                        <span className="flex items-center gap-2 font-medium">
                          <MapPin className="w-4 h-4 text-primary" />
                          {v.endereco}
                        </span>
                      </div>
                      {v.descricao && (
                        <p className="text-gray-600 line-clamp-2 leading-relaxed">{v.descricao}</p>
                      )}
                    </div>
                    <div className="rh-vacancy-actions flex flex-wrap items-center gap-2 shrink-0">
                      <button 
                        onClick={() => { setEditing(v); setModalOpen(true); }}
                        className="p-2.5 rounded-lg text-secondary hover:bg-blue-50 transition-colors"
                        title="Editar"
                        aria-label={`Editar vaga ${v.titulo}`}
                      >
                        <Edit size={16} /> <span>Editar</span>
                      </button>
                      <button 
                        onClick={() => onToggle(v)}
                        className={`p-2.5 rounded-lg transition-colors ${
                          v.status === 'ativa'
                            ? 'hover:bg-yellow-50 text-yellow-600'
                            : 'hover:bg-green-50 text-green-600'
                        }`}
                        title={v.status === 'ativa' ? 'Despublicar' : 'Publicar'}
                        aria-label={`${v.status === 'ativa' ? 'Despublicar' : 'Publicar'} vaga ${v.titulo}`}
                      >
                        {v.status === 'ativa' ? <EyeOff size={16} /> : <Eye size={16} />}
                        <span>{v.status === 'ativa' ? 'Despublicar' : 'Publicar'}</span>
                      </button>
                      <button 
                        onClick={() => onDelete(v.id)}
                        className="p-2.5 rounded-lg text-primary hover:bg-red-50 transition-colors"
                        title="Excluir"
                        aria-label={`Excluir vaga ${v.titulo}`}
                      >
                        <Trash2 size={16} /> <span>Excluir</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center p-4 overflow-y-auto"
            onClick={() => { setModalOpen(false); setEditing(null); }}
          >
            <motion.div 
              initial={{ y: 20, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }} 
              exit={{ y: 20, opacity: 0 }} 
              className="rh-vacancy-modal w-full max-w-3xl bg-white rounded-3xl shadow-2xl my-8"
              role="dialog"
              aria-modal="true"
              aria-labelledby="rh-vacancy-modal-title"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rh-vacancy-modal-header bg-gradient-to-r from-primary to-secondary p-6 rounded-t-3xl">
                <div className="flex items-center justify-between">
                  <h2 id="rh-vacancy-modal-title" className="text-2xl font-bold text-white">{editing ? "Editar Vaga" : "Criar Nova Vaga"}</h2>
                  <button 
                    onClick={() => { setModalOpen(false); setEditing(null); }} 
                    className="p-2 hover:bg-white/20 rounded-lg transition-all text-white"
                    aria-label="Fechar formulário de vaga"
                  >
                    ×
                  </button>
                </div>
              </div>

              <form onSubmit={onSubmit} className="p-8 space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Título da Vaga *</label>
                  <input 
                    name="titulo" 
                    defaultValue={editing?.titulo} 
                    placeholder="Ex: Auxiliar de Limpeza" 
                    className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-primary focus:bg-white transition-all text-gray-900"
                    required 
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Tipo de Contrato *</label>
                    <input 
                      name="tipo_contrato" 
                      defaultValue={editing?.tipo_contrato} 
                      placeholder="Ex: CLT" 
                      className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-primary focus:bg-white transition-all text-gray-900"
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Endereço *</label>
                    <input 
                      name="endereco" 
                      defaultValue={editing?.endereco} 
                      placeholder="Ex: São Paulo/SP" 
                      className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-primary focus:bg-white transition-all text-gray-900"
                      required 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                  <select 
                    name="status" 
                    defaultValue={editing?.status || "ativa"} 
                    className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-primary focus:bg-white transition-all text-gray-900 font-medium"
                  >
                    <option value="ativa">Ativa (Visível no site)</option>
                    <option value="inativa">Inativa (Oculta)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Descrição</label>
                  <textarea 
                    name="descricao" 
                    defaultValue={editing?.descricao} 
                    placeholder="Descreva as principais atividades e responsabilidades..." 
                    className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-primary focus:bg-white transition-all text-gray-900 min-h-[100px]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Requisitos</label>
                  <textarea 
                    name="requisitos" 
                    defaultValue={editing?.requisitos} 
                    placeholder="Liste os requisitos necessários (separados por vírgula ou linha)..." 
                    className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-primary focus:bg-white transition-all text-gray-900 min-h-[100px]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Diferenciais</label>
                  <textarea 
                    name="diferenciais" 
                    defaultValue={editing?.diferenciais} 
                    placeholder="Diferenciais ou benefícios da vaga..." 
                    className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-primary focus:bg-white transition-all text-gray-900 min-h-[100px]"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button 
                    type="button" 
                    onClick={() => { setModalOpen(false); setEditing(null); }} 
                    className="px-6 py-3 rounded-xl border-2 border-gray-200 hover:bg-gray-50 transition-all font-semibold text-gray-700"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-primary to-red-700 hover:from-red-700 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    {editing ? "Salvar Alterações" : "Criar Vaga"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </RHLayout>
  );
}
