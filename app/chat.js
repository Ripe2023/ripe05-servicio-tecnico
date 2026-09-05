import './chat.css';

const root = document.createElement('aside');
root.className = 'ripeChat';
root.innerHTML = `<button class="chatLauncher" aria-expanded="false" aria-controls="ripe-chat-panel">Chat · RIPE_05</button>
<section id="ripe-chat-panel" class="chatPanel" aria-label="Asistente virtual RIPE_05" hidden>
<header><div><strong>Asistente RIPE_05</strong><small>Respuestas automáticas sobre nuestros servicios</small></div><button class="chatClose" aria-label="Cerrar chat">×</button></header>
<div class="chatMessages" role="log" aria-live="polite" aria-relevant="additions" aria-label="Conversación"></div>
<div class="chatTopics" aria-label="Consultas frecuentes"><button>Reparar notebook</button><button>Crear página web</button><button>Precios</button><button>Ubicación</button></div>
<form class="chatForm"><label class="chatSr" for="chat-question">Escribe tu consulta</label><input id="chat-question" placeholder="Escribe tu consulta…" maxlength="500" autocomplete="off" required><button type="submit">Enviar</button></form>
<a class="chatWhatsapp" target="_blank" rel="noopener noreferrer" href="https://wa.me/56957514066">Hablar con RIPE_05 por WhatsApp ↗</a>
</section>`;
document.body.append(root);
const launcher = root.querySelector('.chatLauncher');
const panel = root.querySelector('.chatPanel');
const messages = root.querySelector('.chatMessages');
const input = root.querySelector('input');
const whatsapp = root.querySelector('.chatWhatsapp');
function setOpen(open) {
  panel.hidden = !open;
  launcher.setAttribute('aria-expanded', String(open));
  if (open) input.focus(); else launcher.focus();
}
launcher.addEventListener('click', () => setOpen(panel.hidden));
root.querySelector('.chatClose').addEventListener('click', () => setOpen(false));
root.addEventListener('keydown', event => { if (event.key === 'Escape') setOpen(false); });
function addMessage(text, sender) {
  const message = document.createElement('p');
  message.className = `chatBubble ${sender}`;
  message.textContent = text;
  messages.append(message);
  messages.scrollTop = messages.scrollHeight;
}
export function answer(question) {
  const text = question.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  if (/horario|abren|cierran|domingo|sabado|hora/.test(text)) return 'Para confirmar horarios y disponibilidad, escríbenos por WhatsApp. No tengo un horario de atención confirmado.';
  if (/precio|cuanto|costo|cotiza|valor|presupuesto/.test(text)) return 'La primera orientación es gratuita. El precio de una reparación o página web depende de lo que necesitas; RIPE_05 te explicará la propuesta antes de comenzar. Cuéntanos tu caso por WhatsApp para cotizar.';
  if (/ubicacion|direccion|donde|achao|quinchao/.test(text)) return 'Atendemos en Achao, comuna de Quinchao, Región de Los Lagos. Coordina por WhatsApp el punto de atención antes de llevar tu equipo.';
  if (/pagina|web|sitio|negocio|emprendimiento/.test(text)) return 'Creamos páginas web para negocios y emprendimientos, adaptadas a celulares y con opciones de contacto. Para cotizar, cuéntanos de qué trata tu negocio y qué necesitas mostrar.';
  if (/ssd|ram|memoria|actualiza/.test(text)) return 'Ofrecemos mejoras con SSD y memoria RAM. Revisamos la compatibilidad del equipo y te orientamos antes de realizar cambios. Envíanos la marca y el modelo por WhatsApp.';
  if (/repara|notebook|computador|enciende|lento|pantalla|teclado|calienta|limpieza|mantenci/.test(text)) return 'Realizamos diagnóstico, mantenimiento y reparación de notebooks: limpieza interna, revisión de ventilación y fallas de funcionamiento. Cuéntanos la marca, el modelo y qué ocurre con tu equipo para continuar por WhatsApp.';
  if (/garantia/.test(text)) return 'RIPE_05 explica el diagnóstico y prueba el trabajo antes de entregarlo. Consulta por WhatsApp las condiciones de garantía correspondientes a tu reparación o proyecto.';
  if (/humano|persona|contacto|whatsapp|telefono/.test(text)) return 'Puedes hablar directamente con RIPE_05 al +56 9 5751 4066. Usa el botón de WhatsApp de abajo para continuar.';
  if (/^(hola|buenas|buenos dias|buenas tardes|gracias)[!.\s]*$/.test(text)) return '¡Hola! Puedo orientarte sobre reparación de notebooks, mejoras SSD y RAM, páginas web y ubicación. ¿Qué necesitas?';
  return 'No tengo una respuesta confirmada para esa consulta. Puedo orientarte sobre nuestros servicios, precios y ubicación, o puedes hablar directamente con RIPE_05 por WhatsApp.';
}
function submit(question) {
  const text = question.trim();
  if (!text) return;
  addMessage(text, 'visitor');
  addMessage(answer(text), 'assistant');
  whatsapp.href = `https://wa.me/56957514066?text=${encodeURIComponent(`Hola RIPE_05, mi consulta es: ${text}`)}`;
  input.value = '';
}
root.querySelector('form').addEventListener('submit', event => { event.preventDefault(); submit(input.value); });
root.querySelectorAll('.chatTopics button').forEach(button => button.addEventListener('click', () => submit(button.textContent)));
addMessage('¡Hola! Soy el asistente automático de RIPE_05. ¿Necesitas reparar tu notebook o crear una página web?', 'assistant');
