import DiagnosticAlert from "./diagnostic-alert";

const whatsapp = "https://wa.me/56957514066?text=Hola%2C%20quiero%20aprovechar%20mi%20diagn%C3%B3stico%20gratuito%20con%20RIPE_05";
const photos = Array.from({ length: 23 }, (_, index) => `/fotos/ripe05-${String(index + 1).padStart(2, "0")}.jpeg`);

const services = [
  { n: "01", title: "Mantenimiento preventivo", text: "La limpieza interna, el cambio de pasta térmica y la revisión de ventilación ayudan a prevenir sobrecalentamiento, lentitud y fallas prematuras. Es ideal para conservar el rendimiento de tu notebook y extender su vida útil." },
  { n: "02", title: "Reparación correctiva", text: "Revisamos la causa real de fallas de encendido, lentitud, temperatura, sistema, pantalla, teclado o conectores. Recibes una explicación clara de la reparación recomendada antes de realizar cualquier trabajo." },
  { n: "03", title: "Mejoras y actualizaciones", text: "Un SSD y más memoria RAM pueden cambiar por completo la velocidad de tu equipo. Te orientamos en la mejora adecuada, protegemos tu información con respaldo y dejamos el notebook configurado para usarlo desde el primer día." },
  { n: "04", title: "Creación de páginas web", text: "Creamos páginas web claras, modernas y adaptadas a celulares para que tu negocio se vea profesional, genere confianza y facilite que nuevos clientes te contacten. Es una vitrina digital pensada para emprendimientos y servicios locales." },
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
          <a href="#servicios">Servicios</a><a href="#trabajos">Trabajos</a><a href="#proceso">Proceso</a><a href="#garantia">Compromiso</a>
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
        <div className="sectionHead"><div><p className="kicker dark"><span />Qué hacemos</p><h2>Soluciones técnicas<br/>y digitales.</h2></div><p>Cada servicio está pensado para resolver una necesidad concreta: recuperar el rendimiento de tu notebook o dar presencia digital a tu negocio. Antes de comenzar, explicamos alternativas, tiempos y el resultado que puedes esperar.</p></div>
        <div className="serviceGrid">{services.map((s) => <article className="serviceCard" key={s.n}><span className="number">{s.n}</span><div className="chipIcon">⌁</div><h3>{s.title}</h3><p>{s.text}</p><a href={whatsapp} target="_blank" rel="noreferrer">Consultar servicio →</a></article>)}</div>
      </section>

      <section className="process" id="proceso"><div className="shell processGrid"><div><p className="kicker"><span />Cómo trabajamos</p><h2>Un proceso claro,<br/>sin sorpresas.</h2></div><ol><li><b>01</b><div><h3>Recibimos tu consulta</h3><p>Cuéntanos por WhatsApp qué ocurre con tu notebook o qué necesitas para tu página web. Mientras más detalles compartas, mejor podremos orientarte desde el inicio.</p></div></li><li><b>02</b><div><h3>Revisamos y orientamos</h3><p>Revisamos el equipo para encontrar el origen de la falla o analizamos tu negocio para definir una página web útil, clara y acorde a tus objetivos.</p></div></li><li><b>03</b><div><h3>Autorizas el trabajo</h3><p>Te presentamos la solución, el alcance y las condiciones. El trabajo comienza solamente cuando apruebas la propuesta.</p></div></li><li><b>04</b><div><h3>Probamos y entregamos</h3><p>Probamos el notebook reparado o revisamos la página web antes de entregarla o publicarla, para asegurar un resultado funcional y listo para usar.</p></div></li></ol></div></section>

      <section className="workGallery" id="trabajos">
        <div className="shell">
          <div className="sectionHead galleryHead"><div><p className="kicker"><span />Trabajos reales</p><h2>Experiencia que<br/>puedes ver.</h2></div><p>Conoce parte de nuestro trabajo en mantenimiento, diagnóstico y reparación de equipos. Cada notebook se revisa cuidadosamente antes de ser entregado.</p></div>
          <div className="photoGrid">{photos.map((photo, index) => <figure className={`photoCard photoCard${(index % 5) + 1}`} key={photo}><img src={photo} alt={`Trabajo técnico realizado por RIPE_05, fotografía ${index + 1}`} loading="lazy"/><figcaption><span>RIPE_05</span><b>{String(index + 1).padStart(2, "0")}</b></figcaption></figure>)}</div>
        </div>
      </section>

      <section className="guarantee shell" id="garantia">
        <div className="seal"><img src="/logo-ripe05.png" alt="Sello RIPE 05" /></div>
        <div><p className="kicker dark"><span />Compromiso local</p><h2>Atención desde Achao,<br/>para Quinchao y más.</h2><p>RIPE_05 realiza sus servicios en Achao, comuna de Quinchao, Región de Los Lagos. La atención es directa y cercana: explicamos cada diagnóstico, recomendamos solo lo necesario y cuidamos cada reparación o proyecto web como una inversión de nuestros clientes.</p><div className="facts"><span><b>01</b> Diagnóstico explicado</span><span><b>02</b> Solución a tu medida</span><span><b>03</b> Entrega comprobada</span></div></div>
      </section>

      <section className="cta"><div className="shell"><p className="kicker"><span />Achao · Quinchao · Los Lagos</p><h2>¿Necesitas reparar<br/>o crear tu página web?</h2><p>Escríbenos y cuéntanos qué necesitas. Te ayudaremos a elegir una solución que recupere el rendimiento de tu notebook o haga que tu negocio tenga una presencia web profesional.</p><a className="button light" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp +56 9 5751 4066 <span>↗</span></a></div></section>

      <footer className="shell"><div className="brand"><img src="/logo-ripe05.png" alt="RIPE 05"/><span><b>RIPE_05</b><small>Servicio técnico y web</small></span></div><p>Achao, comuna de Quinchao<br/>Región de Los Lagos</p><p>Mantenimiento y reparación de notebooks<br/>Creación de páginas web para negocios</p><p>© 2026 RIPE_05</p></footer>
      <DiagnosticAlert />
      <a className="floatWa" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Contactar a RIPE 05 por WhatsApp">WA</a>
    </main>
  );
}
