"use client";

import { useEffect, useState } from "react";

const diagnosticWhatsapp = "https://wa.me/56957514066?text=Hola%2C%20quiero%20aprovechar%20mi%20diagn%C3%B3stico%20gratuito%20con%20RIPE_05";

export default function DiagnosticAlert() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return (
    <div className="diagnosticBackdrop" role="dialog" aria-modal="true" aria-labelledby="diagnostic-title">
      <div className="diagnosticAlert">
        <button className="diagnosticClose" type="button" onClick={() => setVisible(false)} aria-label="Cerrar alerta">×</button>
        <p className="kicker"><span />Beneficio RIPE_05</p>
        <div className="diagnosticBadge">$0</div>
        <h2 id="diagnostic-title">¡Aprovecha tu<br/><em>diagnóstico gratuito!</em></h2>
        <p>Cuéntanos qué ocurre con tu notebook y recibe una primera orientación sin costo.</p>
        <a href={diagnosticWhatsapp} target="_blank" rel="noreferrer">Solicitar por WhatsApp <span>↗</span></a>
        <small>Atención directa en Achao · +56 9 5751 4066</small>
      </div>
    </div>
  );
}
