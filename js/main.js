/* ============================================
   VIM MARKETING — main.js
   ============================================ */

// CURSOR PERSONALIZADO
var dot  = document.getElementById('curDot');
var ring = document.getElementById('curRing');
var mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', function(e) {
  mx = e.clientX;
  my = e.clientY;
});

function animCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  dot.style.left  = mx + 'px';
  dot.style.top   = my + 'px';
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

document.querySelectorAll('a, button, .srv-card, .pf-card').forEach(function(el) {
  el.addEventListener('mouseenter', function() { ring.classList.add('hover'); });
  el.addEventListener('mouseleave', function() { ring.classList.remove('hover'); });
});

// NAVBAR SCROLL
window.addEventListener('scroll', function() {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// REVEAL ON SCROLL
function doReveal() {
  var items = document.querySelectorAll('.reveal');
  var wh = window.innerHeight;
  items.forEach(function(el) {
    if (el.getBoundingClientRect().top < wh - 40) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', doReveal);
window.addEventListener('load', function() { doReveal(); setTimeout(doReveal, 200); });
document.addEventListener('DOMContentLoaded', function() { doReveal(); setTimeout(doReveal, 300); });

// TRADUCCIONES
var T = {
  es: {
    nav_srv:'Servicios', nav_pf:'Portafolio', nav_ct:'Contacto',
    h_tag:'Agencia de Marketing Digital — León, Gto.',
    h_l1:'HACEMOS', h_l2:'CRECER', h_l3:'MARCAS.',
    h_sub:'Estrategia digital, campañas publicitarias y presencia online que genera resultados reales para tu negocio.',
    h_cta1:'Trabajemos juntos', h_cta2:'Ver portafolio',
    st1:'Empresas atendidas', st2:'Plataformas', st3:'Ciudades',
    srv_tag:'Lo que hacemos', srv_title:'NUESTROS SERVICIOS',
    srv_desc:'Soluciones digitales completas para escalar tu presencia online y convertir audiencias en clientes.',
    s1n:'PUBLICIDAD DIGITAL', s1d:'Creamos, gestionamos y optimizamos campañas en Facebook & Instagram Ads, TikTok Ads y Google Ads enfocadas en resultados reales: leads, ventas y posicionamiento.',
    s2n:'DESARROLLO WEB', s2d:'Diseñamos sitios web profesionales que transmiten autoridad y convierten visitas en clientes. Responsive, SEO básico y optimización de velocidad.',
    s3n:'TIENDAS EN LÍNEA', s3d:'Creamos tiendas en línea listas para vender 24/7. Catálogo de productos, carrito y checkout personalizados, pasarelas de pago y configuración de envíos.',
    s4n:'BRANDING', s4d:'Construimos marcas profesionales que se diferencian y generan confianza. Logotipo, paleta de colores, tipografías y manual básico de marca.',
    s5n:'FOTOGRAFÍA PROFESIONAL', s5d:'Producción visual profesional para marcas que quieren verse premium. Fotografía de producto, corporativa, para redes sociales y e-commerce.',
    s6n:'PUBLICIDAD EN EVENTOS', s6d:'Llevamos marcas a escenarios de alto impacto: estadios deportivos, ferias y eventos. Publicidad en pantallas, branding y activaciones de marca.',
    s7n:'INFLUENCER MARKETING', s7d:'Conectamos tu marca con influencers y creadores de contenido alineados a tu público objetivo. Selección por nicho, contacto, negociación y gestión.',
    pf_tag:'Casos de éxito', pf_title:'NUESTRO PORTAFOLIO',
    pf_desc:'Marcas que confiaron en nosotros para crecer en el mundo digital.',
    pf_ec:'E-Commerce Nacional', pf_web:'Sitio Institucional', pf_pub:'Publicidad & Animación',
    pf_intl:'E-Commerce Internacional', pf_dev:'En desarrollo',
    p1d:'Desarrollo de tienda en línea para venta nacional. Catálogo digital, pasarela de pagos y estrategia de lanzamiento.',
    p2d:'Tienda en línea especializada en calzado infantil con alcance a todo México. Diseño amigable y experiencia de compra optimizada.',
    p3d:'Plataforma de venta en línea para marca de ropa deportiva streetwear. Diseño premium enfocado en conversión.',
    p4d:'Desarrollo completo de sitio web institucional. Identidad digital, estructura de contenidos y posicionamiento en buscadores.',
    p5d:'Venta de espacio publicitario en la Feria Estatal de León y desarrollo de animación digital para anuncio en evento.',
    p6d:'Presencia publicitaria en la Feria Estatal de León con animación digital de alto impacto para posicionamiento de marca.',
    p7d:'Tienda en línea para venta internacional de sombreros artesanales. En desarrollo con alcance al mercado estadounidense.',
    ct_tag:'Hablemos', ct_title:'¿LISTO PARA CRECER?',
    ct_desc:'Cuéntanos sobre tu negocio y te diremos cómo podemos ayudarte a alcanzar tus objetivos digitales.',
    ct_el:'Email', ct_ll:'Cobertura',
    f_name:'Nombre', f_phone:'Teléfono', f_email:'Correo electrónico',
    f_srv:'Servicio de interés',
    f_s0:'— Selecciona un servicio —', f_s1:'Publicidad Digital', f_s2:'Desarrollo Web',
    f_s3:'Tienda en Línea', f_s4:'Branding', f_s5:'Fotografía Profesional',
    f_s6:'Publicidad en Eventos', f_s7:'Influencer Marketing', f_s8:'Otro',
    f_msg:'Mensaje', f_send:'Enviar mensaje',
    ft_copy:'© 2025 VIM Marketing · vimmarketing.com.mx', ft_home:'Inicio',
    ok:'¡Mensaje enviado! Te contactaremos pronto.',
    er:'Por favor completa todos los campos requeridos.',
    fail:'Error al enviar. Escríbenos por WhatsApp.'
  },
  en: {
    nav_srv:'Services', nav_pf:'Portfolio', nav_ct:'Contact',
    h_tag:'Digital Marketing Agency — León, Mexico',
    h_l1:'WE MAKE', h_l2:'BRANDS', h_l3:'GROW.',
    h_sub:'Digital strategy, advertising campaigns and online presence that generates real results for your business.',
    h_cta1:"Let's work together", h_cta2:'View portfolio',
    st1:'Companies served', st2:'Platforms', st3:'Cities',
    srv_tag:'What we do', srv_title:'OUR SERVICES',
    srv_desc:'Complete digital solutions to scale your online presence and convert audiences into customers.',
    s1n:'DIGITAL ADVERTISING', s1d:'We create, manage and optimize campaigns on Facebook & Instagram Ads, TikTok Ads and Google Ads focused on real results: leads, sales and positioning.',
    s2n:'WEB DEVELOPMENT', s2d:'We design professional websites that convey authority and convert visitors into customers. Responsive, basic SEO and speed optimization.',
    s3n:'ONLINE STORES', s3d:'We build online stores ready to sell 24/7. Product catalog, custom cart and checkout, payment gateways and shipping configuration.',
    s4n:'BRANDING', s4d:'We build professional brands that stand out and build trust. Logo, color palette, typography and basic brand manual.',
    s5n:'PROFESSIONAL PHOTOGRAPHY', s5d:'Professional visual production for brands that want to look premium. Product, corporate, social media and e-commerce photography.',
    s6n:'EVENT ADVERTISING', s6d:'We take brands to high-impact stages: sports stadiums, fairs and events. Screen advertising, branding and brand activations.',
    s7n:'INFLUENCER MARKETING', s7d:'We connect your brand with influencers and content creators aligned with your target audience. Selection, negotiation, management and Ads integration.',
    pf_tag:'Success stories', pf_title:'OUR PORTFOLIO',
    pf_desc:'Brands that trusted us to grow in the digital world.',
    pf_ec:'National E-Commerce', pf_web:'Institutional Website', pf_pub:'Advertising & Animation',
    pf_intl:'International E-Commerce', pf_dev:'In development',
    p1d:'Online store development for national sales. Digital catalog, payment gateway and launch strategy.',
    p2d:"Online store for children's footwear with nationwide reach. User-friendly design and optimized shopping experience.",
    p3d:'Online sales platform for streetwear sports clothing brand. Premium design focused on conversion.',
    p4d:'Complete institutional website development. Digital identity, content structure and search engine positioning.',
    p5d:'Advertising space at the León State Fair and digital animation development for event announcement.',
    p6d:'Advertising presence at the León State Fair with high-impact digital animation for brand positioning.',
    p7d:'Online store for international sales of handcrafted hats. In development targeting the US market.',
    ct_tag:"Let's talk", ct_title:'READY TO GROW?',
    ct_desc:"Tell us about your business and we'll show you how to reach your digital goals.",
    ct_el:'Email', ct_ll:'Coverage',
    f_name:'Name', f_phone:'Phone', f_email:'Email address',
    f_srv:'Service of interest',
    f_s0:'— Select a service —', f_s1:'Digital Advertising', f_s2:'Web Development',
    f_s3:'Online Store', f_s4:'Branding', f_s5:'Professional Photography',
    f_s6:'Event Advertising', f_s7:'Influencer Marketing', f_s8:'Other',
    f_msg:'Message', f_send:'Send message',
    ft_copy:'© 2025 VIM Marketing · vimmarketing.com.mx', ft_home:'Home',
    ok:'Message sent! We will contact you soon.',
    er:'Please complete all required fields.',
    fail:'Error sending. Contact us via WhatsApp.'
  }
};

var lang = 'es';

function setLang(l) {
  lang = l;
  document.querySelectorAll('.lang-btn').forEach(function(b) {
    b.classList.toggle('active', b.textContent === l.toUpperCase());
  });
  var t = T[l];
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var k = el.getAttribute('data-i18n');
    if (t[k] !== undefined) el.textContent = t[k];
  });
}

// FORMULARIO
function sendForm() {
  var t       = T[lang];
  var name    = document.getElementById('f-name').value.trim();
  var phone   = document.getElementById('f-phone').value.trim();
  var email   = document.getElementById('f-email').value.trim();
  var service = document.getElementById('f-service').value;
  var message = document.getElementById('f-message').value.trim();
  var msgEl   = document.getElementById('fmsg');
  var btn     = document.getElementById('btn-sub');

  if (!name || !email || !message) {
    msgEl.textContent = t.er;
    msgEl.className = 'fmsg show err';
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

  fetch('contact.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name:name, phone:phone, email:email, service:service, message:message, lang:lang })
  })
  .then(function(r) { return r.json(); })
  .then(function(d) {
    if (d.success) {
      msgEl.textContent = t.ok;
      msgEl.className = 'fmsg show';
      ['f-name','f-phone','f-email','f-service','f-message'].forEach(function(id) {
        document.getElementById(id).value = '';
      });
    } else {
      msgEl.textContent = t.fail;
      msgEl.className = 'fmsg show err';
    }
  })
  .catch(function() {
    msgEl.textContent = t.fail;
    msgEl.className = 'fmsg show err';
  })
  .finally(function() {
    btn.disabled = false;
    btn.innerHTML = '<span>' + T[lang].f_send + '</span> <i class="fa-solid fa-paper-plane"></i>';
  });
}