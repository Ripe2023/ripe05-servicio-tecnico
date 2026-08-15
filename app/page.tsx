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
