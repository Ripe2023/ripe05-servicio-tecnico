const whatsapp = "https://wa.me/56957514066?text=Hola%2C%20quiero%20cotizar%20un%20servicio%20de%20RIPE_05";

const services = [
  { n: "01", title: "Mantenimiento preventivo", text: "Limpieza interna, cambio de pasta térmica, revisión de ventilación y optimización para evitar fallas y sobrecalentamiento." },
  { n: "02", title: "Reparación correctiva", text: "Diagnóstico y solución de fallas de encendido, lentitud, temperatura, sistema operativo, pantalla, teclado y conectores." },
  { n: "03", title: "Mejoras y actualizaciones", text: "Instalación de SSD, ampliación de memoria RAM, respaldo de información y configuración del equipo." },
  { n: "04", title: "Creación de páginas web", text: "Diseñamos páginas web claras, modernas y adaptadas a celulares para negocios, emprendimientos y servicios locales." },
];

export default function Home() {
  return (
    <main>
      <header className="nav shell">
        <a className="brand" href="#inicio" aria-label="RIPE 05, inicio">
          <img src="/logo-ripe05.png" alt="Logo RIPE 05 sello de garantía" />
          <span><b>RIPE_05</b><small>Servicio técnico y web</small></span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#servicios">Servicios</a><a href="#proceso">Proceso</a><a href="#garantia">Compromiso</a>
        </nav>
        <a className="navCta" href={whatsapp} target="_blank" rel="noreferrer">Solicitar cotización</a>
      </header>

      <section className="hero" id="inicio">
        <div className="gridFx" aria-hidden="true" />
        <div className="shell heroGrid">
          <div className="heroCopy">
            <p className="kicker"><span />Achao · Comuna de Quinchao</p>
            <h1>Soluciones técnicas<br/><em>y digitales.</em></h1>
            <p className="lead">Además de las mantenciones y reparaciones de notebooks, también creo páginas web modernas para negocios y emprendimientos. Atención directa en Achao, comuna de Quinchao, Región de Los Lagos.</p>
            <div className="actions">
              <a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">Cotizar por WhatsApp <span>↗</span></a>
              <a className="button secondary" href="#servicios">Ver servicios</a>
            </div>
            <div className="trustRow"><span>✓ Atención en Achao</span><span>✓ Comuna de Quinchao</span><span>✓ Región de Los Lagos</span></div>
          </div>
          <div className="heroVisual">
            <div className="device"><div className="screen"><span className="code">RIPE_05</span><span className="pulse" /></div><div className="base" /></div>
            <div className="statusCard"><span className="live" /> Sistema listo para ayudarte</div>
            <div className="cornerMark">REPAIR<br/>CREATE<br/>RELIABLE</div>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Servicios destacados"><div>NOTEBOOKS <i>✦</i> LIMPIEZA INTERNA <i>✦</i> SSD Y RAM <i>✦</i> DIAGNÓSTICO <i>✦</i> PÁGINAS WEB <i>✦</i> DISEÑO RESPONSIVO</div></section>

      <section className="section shell" id="servicios">
        <div className="sectionHead"><div><p className="kicker dark"><span />Qué hacemos</p><h2>Soluciones técnicas<br/>y digitales.</h2></div><p>Atendemos notebooks de distintas marcas y creamos páginas web para negocios y emprendimientos. Te explicamos cada alternativa con claridad antes de comenzar.</p></div>
        <div className="serviceGrid">{services.map((s) => <article className="serviceCard" key={s.n}><span className="number">{s.n}</span><div className="chipIcon">⌁</div><h3>{s.title}</h3><p>{s.text}</p><a href={whatsapp} target="_blank" rel="noreferrer">Consultar servicio →</a></article>)}</div>
      </section>

      <section className="process" id="proceso"><div className="shell processGrid"><div><p className="kicker"><span />Cómo trabajamos</p><h2>Un proceso claro,<br/>sin sorpresas.</h2></div><ol><li><b>01</b><div><h3>Recibimos tu consulta</h3><p>Cuéntanos por WhatsApp qué necesitas para tu notebook o proyecto web.</p></div></li><li><b>02</b><div><h3>Revisamos y orientamos</h3><p>Diagnosticamos el equipo o definimos la mejor solución digital para tu negocio.</p></div></li><li><b>03</b><div><h3>Autorizas el trabajo</h3><p>Comenzamos cuando aceptas el servicio y la propuesta.</p></div></li><li><b>04</b><div><h3>Probamos y entregamos</h3><p>Verificamos el resultado antes de la entrega o publicación.</p></div></li></ol></div></section>

      <section className="guarantee shell" id="garantia">
        <div className="seal"><img src="/logo-ripe05.png" alt="Sello RIPE 05" /></div>
        <div><p className="kicker dark"><span />Compromiso local</p><h2>Atención desde Achao,<br/>para Quinchao y más.</h2><p>RIPE_05 realiza sus servicios en Achao, comuna de Quinchao, Región de Los Lagos. Trabajamos con comunicación directa, soluciones claras y cuidado en cada proyecto técnico o digital.</p><div className="facts"><span><b>01</b> Evaluación clara</span><span><b>02</b> Atención directa</span><span><b>03</b> Entrega comprobada</span></div></div>
      </section>

      <section className="cta"><div className="shell"><p className="kicker"><span />Achao · Quinchao · Los Lagos</p><h2>¿Necesitas reparar<br/>o crear tu página web?</h2><p>Escríbenos y cuéntanos lo que necesitas. Te orientaremos para coordinar una solución.</p><a className="button light" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp +56 9 5751 4066 <span>↗</span></a></div></section>

      <footer className="shell"><div className="brand"><img src="/logo-ripe05.png" alt="RIPE 05"/><span><b>RIPE_05</b><small>Servicio técnico y web</small></span></div><p>Achao, comuna de Quinchao<br/>Región de Los Lagos</p><p>Reparación de notebooks<br/>y creación de páginas web</p><p>© 2026 RIPE_05</p></footer>
      <a className="floatWa" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Contactar a RIPE 05 por WhatsApp">WA</a>
    </main>
  );
}
