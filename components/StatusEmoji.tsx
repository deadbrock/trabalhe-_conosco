import React from "react";
import {
  AlertCircle,
  AlertTriangle,
  Calendar,
  CheckCircle,
  Clock,
  Search,
  Settings,
  Star,
  Users,
  XCircle,
} from "@/components/rh-icons";

type StatusProps = {
  status: string;
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
};

const statusConfig: Record<string, { icon: typeof Users; label: string }> = {
  novo: { icon: Users, label: "Novo" },
  em_analise: { icon: Search, label: "Em Análise" },
  aprovado: { icon: CheckCircle, label: "Aprovado" },
  reprovado: { icon: XCircle, label: "Reprovado" },
  em_processo: { icon: Settings, label: "Em Processo" },
  agendado: { icon: Calendar, label: "Agendado" },
  confirmado: { icon: CheckCircle, label: "Confirmado" },
  realizado: { icon: CheckCircle, label: "Realizado" },
  cancelado: { icon: XCircle, label: "Cancelado" },
  pendente: { icon: Clock, label: "Pendente" },
  concluido: { icon: CheckCircle, label: "Concluído" },
  atencao: { icon: AlertTriangle, label: "Atenção" },
  urgente: { icon: AlertCircle, label: "Urgente" },
  sucesso: { icon: CheckCircle, label: "Sucesso" },
  estrela: { icon: Star, label: "Destaque" },
};

const sizeClasses = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
  xl: "h-9 w-9",
};

const colorClasses: Record<string, string> = {
  novo: "bg-blue-100 text-blue-800 border-blue-200",
  em_analise: "bg-yellow-100 text-yellow-800 border-yellow-200",
  aprovado: "bg-green-100 text-green-800 border-green-200",
  reprovado: "bg-red-100 text-red-800 border-red-200",
  em_processo: "bg-purple-100 text-purple-800 border-purple-200",
  agendado: "bg-blue-100 text-blue-800 border-blue-200",
  confirmado: "bg-green-100 text-green-800 border-green-200",
  realizado: "bg-green-100 text-green-800 border-green-200",
  cancelado: "bg-gray-100 text-gray-800 border-gray-200",
  pendente: "bg-orange-100 text-orange-800 border-orange-200",
  concluido: "bg-green-100 text-green-800 border-green-200",
  atencao: "bg-yellow-100 text-yellow-800 border-yellow-200",
  urgente: "bg-red-100 text-red-800 border-red-200",
  sucesso: "bg-green-100 text-green-800 border-green-200",
  estrela: "bg-yellow-100 text-yellow-800 border-yellow-200",
};

export function StatusEmoji({ status, size = "md" }: StatusProps) {
  const config = statusConfig[status.toLowerCase()] || statusConfig.pendente;
  const Icon = config.icon;
  return <Icon className={sizeClasses[size]} role="img" aria-hidden={false} aria-label={config.label} />;
}

export function StatusBadge({
  status,
  showEmoji = true,
  showText = true,
}: StatusProps & { showEmoji?: boolean; showText?: boolean }) {
  const key = status.toLowerCase();
  const config = statusConfig[key] || statusConfig.pendente;

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium ${colorClasses[key] || colorClasses.pendente}`}>
      {showEmoji && <StatusEmoji status={status} size="sm" />}
      {showText && <span>{config.label}</span>}
    </span>
  );
}

export function ProgressEmojis({ current, total }: { current: number; total: number }) {
  const percentage = total > 0 ? Math.min(100, Math.max(0, Math.round((current / total) * 100))) : 0;
  const Icon = percentage === 100 ? CheckCircle : percentage >= 50 ? Clock : AlertCircle;

  return (
    <div className="flex items-center gap-2">
      <Icon className="h-6 w-6 text-slate-600" />
      <div className="flex-1">
        <div className="text-sm font-medium text-gray-700">{current} de {total} ({percentage}%)</div>
        <div className="mt-1 h-2 w-full rounded-full bg-gray-200">
          <div className="h-2 rounded-full bg-primary transition-all duration-500" style={{ width: `${percentage}%` }} />
        </div>
      </div>
    </div>
  );
}
