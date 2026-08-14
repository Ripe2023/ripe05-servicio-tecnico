const whatsapp = "https://wa.me/56957514066?text=Hola%2C%20necesito%20un%20diagn%C3%B3stico%20para%20mi%20notebook";

const services = [
  { n: "01", title: "Mantenimiento preventivo", text: "Limpieza interna, cambio de pasta térmica, revisión de ventilación y optimización para evitar fallas y sobrecalentamiento." },
  { n: "02", title: "Reparación correctiva", text: "Diagnóstico y solución de fallas de encendido, lentitud, temperatura, sistema operativo, pantalla, teclado y conectores." },
  { n: "03", title: "Mejoras y actualizaciones", text: "Instalación de SSD, ampliación de memoria RAM, respaldo de información y configuración del equipo." },
];

export default function Home() {
  return (
    <main>
      <header className="nav shell">
        <a className="brand" href="#inicio" aria-label="RIPE 05 Servicio Técnico, inicio">
          <img src="/logo-ripe05.png" alt="Logo RIPE 05 sello de garantía" />
          <span><b>RIPE_05</b><small>Servicio técnico</small></span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#servicios">Servicios</a><a href="#proceso">Proceso</a><a href="#garantia">Garantía</a>
        </nav>
        <a className="navCta" href={whatsapp} target="_blank" rel="noreferrer">Solicitar diagnóstico</a>
      </header>

      <section className="hero" id="inicio">
        <div className="gridFx" aria-hidden="true" />
        <div className="shell heroGrid">
          <div className="heroCopy">
            <p className="kicker"><span />Servicio técnico en Achao</p>
            <h1>Tu notebook<br/><em>vuelve a rendir.</em></h1>
            <p className="lead">Mantenimiento preventivo y reparación correctiva con diagnóstico claro, atención directa y sello de garantía.</p>
            <div className="actions">
              <a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">Cotizar por WhatsApp <span>↗</span></a>
              <a className="button secondary" href="#servicios">Ver servicios</a>
            </div>
            <div className="trustRow"><span>✓ Diagnóstico responsable</span><span>✓ Atención en Achao</span><span>✓ Garantía de servicio</span></div>
          </div>
          <div className="heroVisual">
            <div className="device">
              <div className="screen"><span className="code">RIPE_05</span><span className="pulse" /></div>
              <div className="base" />
            </div>
            <div className="statusCard"><span className="live" /> Sistema listo para diagnóstico</div>
            <div className="cornerMark">REPAIR<br/>RESTORE<br/>RELIABLE</div>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Servicios destacados"><div>NOTEBOOKS <i>✦</i> LIMPIEZA INTERNA <i>✦</i> SISTEMA OPERATIVO <i>✦</i> SSD Y RAM <i>✦</i> DIAGNÓSTICO <i>✦</i> RESPALDO DE DATOS</div></section>

      <section className="section shell" id="servicios">
        <div className="sectionHead"><div><p className="kicker dark"><span />Qué hacemos</p><h2>Soluciones que<br/>alargan la vida útil.</h2></div><p>Trabajamos con notebooks de distintas marcas. Antes de reparar, revisamos el equipo y explicamos la solución recomendada.</p></div>
        <div className="serviceGrid">{services.map((s)=><article className="serviceCard" key={s.n}><span className="number">{s.n}</span><div className="chipIcon">⌁</div><h3>{s.title}</h3><p>{s.text}</p><a href={whatsapp} target="_blank" rel="noreferrer">Consultar servicio →</a></article>)}</div>
      </section>

      <section className="process" id="proceso"><div className="shell processGrid"><div><p className="kicker"><span />Cómo trabajamos</p><h2>Un proceso claro,<br/>sin sorpresas.</h2></div><ol><li><b>01</b><div><h3>Recibimos tu consulta</h3><p>Cuéntanos por WhatsApp qué ocurre con el equipo.</p></div></li><li><b>02</b><div><h3>Revisamos y diagnosticamos</h3><p>Identificamos la falla y te informamos la alternativa de solución.</p></div></li><li><b>03</b><div><h3>Autorizas el trabajo</h3><p>La reparación comienza cuando aceptas el servicio propuesto.</p></div></li><li><b>04</b><div><h3>Probamos y entregamos</h3><p>Verificamos el funcionamiento antes de devolverte el notebook.</p></div></li></ol></div></section>

      <section className="guarantee shell" id="garantia">
        <div className="seal"><img src="/logo-ripe05.png" alt="Sello de garantía RIPE 05" /></div>
        <div><p className="kicker dark"><span />Compromiso técnico</p><h2>Servicio con sello<br/>de garantía.</h2><p>Cada trabajo se realiza con cuidado, comunicación directa y pruebas de funcionamiento. Las condiciones de garantía se informan según la reparación realizada y los componentes utilizados.</p><div className="facts"><span><b>01</b> Evaluación técnica</span><span><b>02</b> Información clara</span><span><b>03</b> Pruebas de entrega</span></div></div>
      </section>

      <section className="cta"><div className="shell"><p className="kicker"><span />Achao · Quinchao</p><h2>¿Tu notebook necesita<br/>una revisión?</h2><p>Escríbenos y cuéntanos el problema. Te orientaremos para coordinar el diagnóstico.</p><a className="button light" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp +56 9 5751 4066 <span>↗</span></a></div></section>

      <footer className="shell"><div className="brand"><img src="/logo-ripe05.png" alt="RIPE 05"/><span><b>RIPE_05</b><small>Servicio técnico</small></span></div><p>Achao, Quinchao<br/>Región de Los Lagos</p><p>Reparación y mantenimiento<br/>preventivo y correctivo</p><p>© 2026 RIPE_05</p></footer>
      <a className="floatWa" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Contactar a RIPE 05 por WhatsApp">WA</a>
    </main>
  );
}
