"use client";

import { useEffect, useState } from "react";

interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaInitializer() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) void navigator.serviceWorker.register("/sw.js");
    const onInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
      setVisible(true);
    };
    window.addEventListener("beforeinstallprompt", onInstall);
    return () => window.removeEventListener("beforeinstallprompt", onInstall);
  }, []);

  async function install() {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const result = await installPrompt.userChoice;
    if (result.outcome === "accepted") setVisible(false);
    setInstallPrompt(null);
  }

  if (!visible) return null;
  return <aside className="install-banner" aria-label="Instalar aplicación"><span>G</span><div><strong>Usar en tu celular</strong><small>Instala GeneradorDeContenido en tu pantalla de inicio.</small></div><button onClick={install}>Instalar</button><button className="install-close" aria-label="Cerrar" onClick={() => setVisible(false)}>×</button></aside>;
}
