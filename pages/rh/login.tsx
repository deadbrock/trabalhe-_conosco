import React, { useEffect, useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail } from "@/components/rh-icons";
import LoginSuccessTransition from "@/components/LoginSuccessTransition";
import { apiPost } from "@/lib/api";
import { rhDisplayName } from "@/lib/rh-display-name";

type LoginFieldProps = {
  id: string;
  label: string;
  type: "email" | "password";
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  errorId?: string;
  Icon: React.ComponentType<{ className?: string }>;
};

function LoginField({ id, label, type, value, onChange, autoComplete, errorId, Icon }: LoginFieldProps) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="rh-login-field">
      <label htmlFor={id}>{label}</label>
      <div className="rh-login-input-wrap">
        <Icon className="rh-login-field-icon" />
        <input
          id={id}
          type={isPassword && passwordVisible ? "text" : type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={isPassword ? "Sua senha" : "seu@email.com"}
          autoComplete={autoComplete}
          required
          aria-invalid={Boolean(errorId)}
          aria-describedby={errorId}
        />
        {isPassword && (
          <button
            type="button"
            className="rh-login-password-toggle"
            onClick={() => setPasswordVisible(!passwordVisible)}
            aria-label={passwordVisible ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={passwordVisible}
          >
            {passwordVisible ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [showTransition, setShowTransition] = useState(false);
  const [userName, setUserName] = useState("");
  const errorId = useId();

  useEffect(() => {
    setSessionExpired(router.query.expired === "true");
  }, [router.query.expired]);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const data = await apiPost<{ token: string; usuario?: { nome: string } }>("/auth/login", { email, senha });
      localStorage.setItem("rh_token", data.token);
      const name = rhDisplayName(data.usuario?.nome || email.split("@")[0]);
      localStorage.setItem("rh_user_name", name);
      setUserName(name);
      setShowTransition(true);
    } catch (err) {
      console.error("Erro de login:", err);
      setError("Credenciais inválidas. Verifique seu e-mail e senha.");
    } finally {
      setLoading(false);
    }
  };

  const handleCloseTransition = () => {
    setShowTransition(false);
    router.push("/rh");
  };

  return (
    <main className="rh-login">
      {showTransition && (
        <LoginSuccessTransition userName={userName} onClose={handleCloseTransition} />
      )}

      <aside className="rh-login-story" aria-label="Trabalhe Conosco FG Services">
        <div className="rh-login-story-brand">
          <Image src="/fg-logo.jpg" alt="" width={54} height={54} priority />
          <div><strong>FG Services</strong><span>Trabalhe Conosco</span></div>
        </div>

        <motion.div
          className="rh-login-story-main"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="rh-login-story-kicker">AMBIENTE DE TRABALHO · RH</span>
          <h2>Boas decisões começam com boas pessoas.</h2>
          <p>Um lugar para acompanhar oportunidades, candidaturas e cada etapa da seleção.</p>
        </motion.div>

        <div className="rh-login-story-footer">
          <span>GESTÃO DE TALENTOS</span>
          <span>FG SERVICES <i aria-hidden="true" /> {new Date().getFullYear()}</span>
        </div>
      </aside>

      <section className="rh-login-main" aria-labelledby="rh-login-title">
        <div className="rh-login-main-top">
          <div className="rh-login-mobile-brand">
            <Image src="/fg-logo.jpg" alt="" width={42} height={42} priority />
            <strong>FG Services</strong>
          </div>
          <Link href="/" className="rh-login-back">
            <ArrowLeft size={17} /> Voltar ao site
          </Link>
        </div>

        <motion.div
          className="rh-login-form-area"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.1 }}
        >
          <div className="rh-login-heading">
            <span className="rh-login-eyebrow">ACESSO RESTRITO / EQUIPE RH</span>
            <h1 id="rh-login-title">Acesse o painel.</h1>
            <p>Entre com suas credenciais para continuar seu trabalho.</p>
          </div>

          <form onSubmit={onSubmit} className="rh-login-form" aria-busy={loading}>
            <LoginField
              id="rh-email"
              label="E-mail"
              type="email"
              value={email}
              onChange={setEmail}
              autoComplete="email"
              errorId={error ? errorId : undefined}
              Icon={Mail}
            />
            <LoginField
              id="rh-senha"
              label="Senha"
              type="password"
              value={senha}
              onChange={setSenha}
              autoComplete="current-password"
              errorId={error ? errorId : undefined}
              Icon={Lock}
            />

            {sessionExpired && (
              <p className="rh-login-message rh-login-session" role="status">
                Sua sessão expirou. Faça login novamente para continuar.
              </p>
            )}
            {error && (
              <p className="rh-login-message rh-login-error" id={errorId} role="alert">{error}</p>
            )}

            <button type="submit" disabled={loading} className="rh-login-submit">
              <span>{loading ? "Entrando..." : "Entrar no painel"}</span>
              <ArrowRight size={19} />
            </button>

            <a
              href="mailto:suporte@fgservices.com.br?subject=Esqueci%20minha%20senha%20-%20Trabalhe%20Conosco%20RH"
              className="rh-login-help"
            >
              Esqueci minha senha
            </a>
          </form>
        </motion.div>

        <footer className="rh-login-main-footer">
          <span>Trabalhe Conosco · FG Services</span>
          <span>Área exclusiva para a equipe RH.</span>
        </footer>
      </section>
    </main>
  );
}
