import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";

interface LoginSuccessTransitionProps {
  userName?: string;
  onClose: () => void;
}

export default function LoginSuccessTransition({ userName, onClose }: LoginSuccessTransitionProps) {
  const [countdown, setCountdown] = useState(3);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const countdownInterval = window.setInterval(() => {
      setCountdown(prev => Math.max(0, prev - 1));
    }, 1000);
    const redirectTimeout = window.setTimeout(onClose, 3000);

    return () => {
      window.clearInterval(countdownInterval);
      window.clearTimeout(redirectTimeout);
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#173c32] p-4"
      >
        <motion.div
          initial={reduceMotion ? false : { y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: .4 }}
          className="w-full max-w-sm rounded-xl bg-[#fbfaf6] px-8 py-10 text-center shadow-2xl"
        >
          <Image src="/fg-logo.jpg" alt="FG Services" width={56} height={56} className="mx-auto rounded-lg" />
          <span className="mt-7 block text-[11px] font-bold tracking-[.16em] text-[#6a786f]">ACESSO AUTORIZADO</span>
          <h1 className="mt-3 mb-2 font-[Georgia] text-3xl font-normal text-[#193a30]">
            {userName ? `Olá, ${userName}.` : "Bem-vindo."}
          </h1>
          <p className="mb-6 text-sm text-[#506456]">Seu painel está pronto para começar.</p>
          <div className="mx-auto mb-4 h-1 w-20 overflow-hidden rounded-full bg-[#e3e8e1]" aria-hidden="true">
            <div className="h-full bg-[#255447] transition-all duration-1000" style={{ width: `${((3 - countdown) / 3) * 100}%` }} />
          </div>
          <p className="text-xs text-[#637269]">Redirecionando em {countdown}s...</p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
