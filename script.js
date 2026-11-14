/* ==============================================
   JAFET BRITO — Portfolio Hub Script
   ============================================== */

// ---- STATE ----
// Cada idioma es una página propia (/, /es/, /fr/): el idioma sale de <html lang>
let currentLang = ['es', 'en', 'fr'].includes(document.documentElement.lang) ? document.documentElement.lang : 'en';

const texts = {
    es: {
        label: 'EN',
        name: 'Jafet Brito',
        title: 'Especialista en Ciberseguridad e Ingeniero de Software',
        sites: 'Proyectos',
        blog: 'Blog & Publicaciones',
        status: 'System Status: Óptimo. Encriptación de realidad activa. 🛡️',
        badge: 'Disponible para proyectos',
        pillSec: "Ciberseguridad",
        pillAi: "Inteligencia Artificial",
        pillAuto: "Automatización",
        pillSoft: "Software a la medida",
        pillWeb: "Desarrollo Web",
        heroHeadline: "Protejo tu negocio y construyo la tecnología que lo hace crecer.",
        heroText: "Soy especialista en ciberseguridad e ingeniero de software. Ayudo a empresas, emprendedores y personas a proteger su información, automatizar su trabajo con inteligencia artificial y convertir sus ideas en software y aplicaciones reales: seguros, rápidos y hechos a la medida.",
        heroMission: "Mi misión es clara: crear un mundo digital más seguro, empezando por las personas que lo usan.",
        heroCtaServices: "Ver servicios",
        heroCtaContact: "Hablemos de tu proyecto",
        secB1: "Pruebas de penetración (pentesting) a sitios web, aplicaciones y redes",
        secB2: "Auditorías de seguridad y análisis de vulnerabilidades",
        secB3: "Reportes claros con riesgos priorizados y cómo resolverlos",
        secB4: "Configuración segura de servidores y sistemas (hardening)",
        secB5: "Prevención de phishing y fraudes digitales para tu equipo",
        secTitle: "Ciberseguridad y Pentesting",
        secTag: "Encuentro las vulnerabilidades antes que los atacantes.",
        secDesc: "Un ataque puede costarte dinero, clientes y reputación. Evalúo tu seguridad como lo haría un atacante real y te entrego un plan claro para corregir cada falla, explicado sin tecnicismos.",
        aiB1: "Chatbots y asistentes virtuales que atienden a tus clientes 24/7",
        aiB2: "Agentes de IA que ejecutan tareas de principio a fin",
        aiB3: "IA entrenada con la información de tu empresa",
        aiB4: "Análisis de documentos y extracción automática de datos",
        aiB5: "Integración de modelos de IA en tus sistemas actuales",
        aiTitle: "Inteligencia Artificial",
        aiTag: "Pon a la IA a trabajar para tu negocio.",
        aiDesc: "La inteligencia artificial ya es una ventaja competitiva. Diseño soluciones de IA prácticas que atienden a tus clientes, analizan información y realizan tareas completas por ti.",
        autoB1: "Automatización de facturas, reportes, cotizaciones y correos",
        autoB2: "Conexión entre tus apps: CRM, WhatsApp, correo y hojas de cálculo",
        autoB3: "Flujos de trabajo que funcionan sin intervención humana",
        autoB4: "Seguimiento y notificaciones automáticas a tus clientes",
        autoB5: "Plataformas de automatización empresarial con Rubics Digital Solutions",
        autoTitle: "Automatización de procesos",
        autoTag: "Deja que el trabajo repetitivo se haga solo.",
        autoDesc: "Si tu equipo pierde horas copiando datos, enviando correos o armando reportes, eso se puede automatizar. Menos trabajo manual, menos errores y más tiempo para lo que hace crecer tu negocio.",
        softB1: "Sistemas de gestión: clientes (CRM), inventarios, citas y cotizaciones",
        softB2: "Aplicaciones web y móviles",
        softB3: "Plataformas SaaS completas",
        softB4: "Paneles de control y reportes en tiempo real",
        softB5: "Herramientas para emprendedores y proyectos personales",
        softTitle: "Software a la medida",
        softTag: "Si lo puedes imaginar, lo puedo construir.",
        softDesc: "Cuando ningún programa se adapta a tu forma de trabajar, creo uno que sí. Sistemas diseñados alrededor de tu negocio o de tu idea, seguros desde el primer día y listos para crecer contigo.",
        webB1: "Sitios web profesionales para empresas y marcas personales",
        webB2: "Landing pages enfocadas en conseguir clientes",
        webB3: "Tiendas en línea",
        webB4: "Optimización SEO y velocidad de carga",
        webB5: "Mantenimiento y seguridad continua",
        webTitle: "Desarrollo Web",
        webTag: "Tu mejor vendedor, trabajando las 24 horas.",
        webDesc: "Un sitio web profesional genera confianza y te trae clientes mientras duermes. Construyo sitios rápidos, atractivos, optimizados para aparecer en Google y protegidos contra ataques.",
        consB1: "Diagnóstico tecnológico y de seguridad de tu negocio",
        consB2: "Plan de transformación digital paso a paso",
        consB3: "Selección de herramientas y proveedores",
        consB4: "Acompañamiento durante todo el proyecto",
        consTitle: "Consultoría tecnológica",
        consTag: "¿No sabes por dónde empezar? Te guío.",
        consDesc: "Te ayudo a tomar las decisiones correctas antes de invertir: qué tecnología usar, qué automatizar primero y cómo proteger lo que ya tienes.",
        servicesLabel: "Servicios",
        servicesHeadline: "¿Qué puedo hacer por ti o por tu empresa?",
        servicesIntro: "Soluciones de tecnología y seguridad de principio a fin: desde la idea hasta un sistema funcionando, protegido y listo para crecer.",
        whyLabel: "¿Por qué trabajar conmigo?",
        why1Title: "Construyo y protejo",
        why1Text: "La mayoría de los desarrolladores no son expertos en seguridad. Yo sí: todo lo que construyo nace protegido, y todo lo que protejo lo entiendo desde adentro.",
        why2Title: "Te hablo claro",
        why2Text: "Sin tecnicismos ni letras chiquitas. Sabrás qué se va a hacer, por qué y cómo beneficia a tu negocio.",
        why3Title: "Hecho a tu medida",
        why3Text: "Cada solución se diseña para tus objetivos, tu presupuesto y tu forma de trabajar. Nada genérico.",
        ctaTitle: "¿Listo para proteger y hacer crecer tu negocio?",
        ctaText: "Cuéntame tu idea, tu problema o tu duda de seguridad. Te respondo personalmente y te explico, con claridad, cómo puedo ayudarte.",
        ctaEmail: "Enviar un correo",
        ctaTelegram: "Telegram",
        projectsHeadline: "Trabajo real, resultados reales",
        projectsIntro: "Sitios, plataformas y herramientas que he diseñado y construido para clientes y para mis propios productos. Todos están en línea: entra y pruébalos.",
        groupClients: "Clientes y empresa",
        pCcjgTag1: "Sitio web",
        pCcjgTag2: "Diseño UX",
        pCcjgTag3: "Ontario, Canadá",
        pCcjgKind: "Cliente · Sitio web",
        pCcjgDesc: "Sitio web para una empresa de limpieza comercial en Ontario, Canadá. Diseño premium con efecto antes/después que muestra el resultado del servicio en segundos y llamadas a la acción directas para conseguir clientes.",
        pView: "Ver proyecto",
        pRubicsTag1: "3D",
        pRubicsTag2: "Blog técnico",
        pRubicsTag3: "SEO",
        pRubicsKind: "Mi empresa · Sitio web",
        pRubicsDesc: "Mi empresa de ciberseguridad, software, sitios web, apps y SEO. Experiencia 3D inmersiva, portafolio filtrable por categoría y blog técnico de seguridad.",
        groupProducts: "Productos propios",
        pOliverTag1: "IA",
        pOliverTag2: "Mundo VR",
        pOliverTag3: "Multilenguaje",
        pOliverKind: "Producto propio · Educación",
        pOliverDesc: "Plataforma educativa inmersiva con más de 80 cursos en 31 categorías, un mundo virtual para explorar y 13 mascotas con IA que acompañan al estudiante.",
        pForgeTag1: "IA",
        pForgeTag2: "Prompt Engineering",
        pForgeTag3: "Privacidad",
        pForgeKind: "Producto propio · IA",
        pForgeDesc: "Estudio de ingeniería de prompts con tres herramientas: constructor semántico, creador de agentes de IA y constructor rápido. Tu biblioteca se guarda solo en tu navegador: privacidad total.",
        pGatosTag1: "IA",
        pGatosTag2: "Productividad",
        pGatosKind: "Producto propio · IA",
        pGatosDesc: "Gestor de prompts para guardar, calificar, buscar y organizar por categoría tus mejores instrucciones de IA, listas para reutilizar.",
        pQrKind: "Herramienta gratis · Códigos QR",
        pQrDesc: "Generador de códigos QR gratis y sin registro: colores, degradados, logo y marcos, comprobación automática de que se puede escanear, creación masiva desde CSV, escáner y descarga en PNG, SVG, JPG, WebP o PDF. Todo se genera en tu navegador.",
        pQrTag1: "Herramienta gratis",
        pQrTag2: "Códigos QR",
        pQrTag3: "Privacidad",
        pMarksKind: "Producto propio · Productividad",
        pMarksDesc: "Gestor personal de marcadores con cuenta propia: guarda, organiza y encuentra tus enlaces favoritos en un solo lugar.",
        pMarksTag1: "Productividad",
        pMarksTag2: "Web app",
        pCatvisKind: "Producto propio · Productividad",
        pCatvisDesc: "Asistente que te avisa lo que tienes pendiente y se sincroniza en todas tus computadoras. Crea tu cuenta y deja de olvidar tareas y compromisos.",
        pCatvisTag1: "Productividad",
        pCatvisTag2: "Recordatorios",
        pCatvisTag3: "Sincronización",
        ytHeadline: "Aprende conmigo en YouTube",
        ytIntro: "Ciberseguridad, programación e ingeniería inversa explicadas de forma directa, visual y sin ego.",
        ytIrTag1: "Hacking ético",
        ytIrTag2: "Ciberseguridad",
        ytIrTag3: "Ingeniería inversa",
        ytIrTag4: "Programación",
        ytIrDesc: "Hacking ético explicado sin magia: documentales técnicos y laboratorios visuales sobre la historia de los lenguajes, la anatomía de los exploits más famosos y la filosofía detrás de la seguridad. Aquí entiendes el porqué del fallo, no solo el cómo.",
        ytSubscribe: "Suscribirme",
        ytVisit: "Ver canal",
        ytOaDesc: "El canal de Oliver Academy, la escuela en línea donde cada curso tiene su propia mascota con IA: presentaciones, clases y novedades de la plataforma.",
        ytOaTag1: "Educación",
        ytOaTag2: "IA",
        ytOaTag3: "Cursos",
        profilesLabel: "Formación y perfiles",
        profilesHeadline: "Aprendizaje continuo que puedes verificar",
        profilesIntro: "Mis cursos, mi práctica en hacking ético, mi trayectoria profesional y mi día a día, a un clic.",
        b1Cat: "Ciberseguridad",
        b1Title: "🗺️ Roadmap Completo de OSINT y Ciberseguridad 2026: De Intermedio a Especialista",
        b1Desc: "La guía de rutas más completa del blog: un roadmap integrado que cubre OSINT, Pentesting/Red Team y Blue Team/SOC desde nivel intermedio hasta…",
        bRead: "Leer publicación",
        b2Cat: "OSINT",
        b2Title: "🕵️ Arsenal OSINT 2026: Herramientas, Dorks y Técnicas para Investigadores",
        b2Desc: "Guía intermedia de herramientas OSINT online organizadas por categoría: dominios e infraestructura, personas y redes sociales, imágenes y…",
        b3Cat: "IA · Investigación",
        b3Title: "🧠 El Punto Ciego de la IA: Explotación Estructural en Prompt Engineering",
        b3Desc: "Una investigación original que introduce el Framework de Explotación Estructural (F.E.E.): el vector de ataque que la industria ha ignorado. Mientras…",
        b4Cat: "Ingeniería social",
        b4Title: "🎭 La Ingeniería Social de la IA: Del Teatro Griego al Spear Phishing Automatizado",
        b4Desc: "Una investigación filosófica, sociológica y técnica sobre la evolución del engaño humano: desde los impostores del siglo XVIII hasta el Kevin Mitnick…",
        b5Cat: "Libro · Git",
        b5Title: "🐱 Git con Oliver 2026: De Script Kitty a Hacker Cat — La Guía Completa",
        b5Desc: "La guía de Git más divertida del internet: Oliver the Hacker Cat salva a Script Kitty del despido en cada capítulo mientras aprende Git desde cero…",
        b6Cat: "Libro · Python",
        b6Title: "🐍 Python Aumentado: El Libro que los Otros 9 Millones No Escribieron",
        b6Desc: "El libro de Python más completo de 2026: desde cero hasta producción, con IA integrada en cada capítulo. Ciberseguridad, Data Science…",
        blogHeadline: "Comparto lo que sé",
        blogIntro: "Guías, investigaciones y libros sobre ciberseguridad, OSINT e inteligencia artificial, explicados para que cualquiera los entienda.",
        navServices: "Servicios",
        navProjects: "Proyectos",
        navYoutube: "YouTube",
        navProfiles: "Formación",
        navBlog: "Blog",
        navContact: "Contrátame",
        pfLiHeadline: "Especialista en Ciberseguridad e Ingeniero de Software",
        pfLiBtn: "+ Conectar",
        pfPlStat: "cursos aprobados",
        pfPlChip1: "Ciberseguridad",
        pfPlChip2: "Programación",
        pfPlChip3: "IA",
        pfPlBtn: "Ver mis cursos",
        pfThmText: "Laboratorios reales de hacking ético donde pongo a prueba mis habilidades.",
        pfThmBtn: "Ver perfil",
        pfHrText: "Retos de programación, algoritmos y resolución de problemas para mantener mis habilidades afiladas.",
        pfHrBtn: "Ver perfil",
        pfIgBio: "Ciberseguridad, código y gatos 🐱. Mi día a día y los proyectos detrás de cámaras.",
        pfIgPrivate: "Cuenta privada · sígueme para ver mis fotos",
        pfIgBtn: "Seguir",
        langBadge: "Disponible en 3 idiomas",
        themeMenu: "Tema",
        themeDark: "Oscuro",
        themeLight: "Claro",
        themeOliver: "Naranja",
        pillApps: "Aplicaciones",
        appsTitle: "Aplicaciones móviles y web",
        appsTag: "Tu idea, convertida en una app que la gente usa.",
        appsDesc: "Diseño y desarrollo aplicaciones para celular y para la web: con cuentas de usuario, sincronización entre dispositivos y seguridad desde el primer día. Como CatVis, Mis Marcadores u Oliver Academy.",
        appsB1: "Apps para Android y iPhone",
        appsB2: "Aplicaciones web progresivas (PWA) que se instalan como una app",
        appsB3: "Cuentas de usuario, base de datos y sincronización en la nube",
        appsB4: "Integración con IA, WhatsApp y tus sistemas actuales",
        appsB5: "Diseño pensado primero para el celular",
        appsNote: "¿Tienes una idea para una app? También desarrollamos aplicaciones completas: desde el diseño de las pantallas hasta publicarlas y mantenerlas funcionando.",
        appsNoteCta: "Cuéntame tu idea",
        promoBadge: "Nuevo",
        promoTitle: "Ya abrió Oliver Academy 🐱",
        promoText: "Mi escuela en línea: más de 80 cursos donde cada uno tiene su propia mascota con IA que te acompaña clase por clase. Crea tu cuenta gratis y prueba las primeras clases de cada curso.",
        promoCta: "Probar gratis",
        promoYt: "Ver el canal",
        promoClose: "Ahora no",
        hireLabel: "Contrátame",
        hireTitle: "¿Tienes un negocio o un proyecto en mente?",
        hireText: "Elige el medio que prefieras y cuéntame qué necesitas. Te respondo personalmente con una propuesta clara. Sin compromiso.",
        hireEmailBtn: "Escríbeme un correo",
        hireQrTitle: "Escanea y guarda mi contacto",
        hireQrText: "Apunta la cámara de tu celular al código y mi tarjeta de contacto se agrega a tu agenda.",
        hireVcf: "Descargar contacto (.vcf)",
        hireQrMade: "Código creado con QR JB",
        navCv: "CV",
        navMenu: "Menú",
        cvLabel: "Hoja de vida",
        cvHeadline: "Mi hoja de vida, según lo que buscas",
        cvIntro: "Mi currículum completo y tres versiones enfocadas en cada especialidad, en español, inglés y francés.",
        cvSecTitle: "Ciberseguridad",
        cvSecDesc: "Pentesting, auditorías, hacking ético y seguridad defensiva.",
        cvEngTitle: "Ingeniería de software",
        cvEngDesc: "Desarrollo de software, sitios web, aplicaciones y sistemas a la medida.",
        cvAiTitle: "Inteligencia artificial",
        cvAiDesc: "Agentes, automatización, prompt engineering e integración de modelos de IA.",
        footerMade: "Creado por",
        statusLines: ["System Status: Óptimo. Encriptación de la realidad activa. 🛡️", "Escaneando vulnerabilidades… 0 amenazas encontradas ✅", "Compilando ideas en código… 100% ✔", "Oliver 🐱 revisando el firewall… todo en orden.", "Entrenando modelos de IA con café ☕…", "Conexión cifrada establecida 🔐 Bienvenido."],
        cvView: "Ver hoja de vida",
        blogAll: "Ver todo el blog en jafetbrito.blog",
        pGuardianKind: "Producto propio · Ciberseguridad",
        pGuardianDesc: "Asistente de seguridad personal: revisa qué tan protegidos están tu computadora, tu celular, tu red, tus contraseñas y tus respaldos con listas de verificación paso a paso, explicadas en lenguaje sencillo y técnico, con notas separadas para ti y para tu equipo de TI. Todo se guarda solo en tu dispositivo.",
        pGuardianTag1: "Ciberseguridad",
        pGuardianTag2: "Auditoría",
        pGuardianTag3: "Privacidad",
        heroHumanLead: "La seguridad no es solo tecnología: es gente.",
        heroHumanText: "La mayoría de los ataques no rompen un sistema, engañan a una persona: un correo urgente, una llamada que suena legítima, un enlace que parece de confianza. Por eso mi trabajo no se queda en el código. Te explico cómo piensan los atacantes, te ayudo a reconocer sus trucos antes de caer en ellos y creo herramientas y capacitaciones prácticas, como simulaciones de phishing y retos de hacking, para que tú y tu equipo se defiendan con confianza y sin tecnicismos.",
        trainTitle: "Capacitación en ciberseguridad",
        trainTag: "Tu equipo, tu mejor defensa.",
        trainDesc: "Talleres y charlas prácticas para que tu equipo reconozca un engaño antes de caer en él. Aprenden cómo piensan los atacantes con ejemplos reales y ejercicios interactivos, explicados sin tecnicismos.",
        trainB1: "Talleres de concientización para equipos y organizaciones",
        trainB2: "Cómo detectar phishing, fraudes y suplantación de identidad",
        trainB3: "Simulaciones y ejercicios prácticos con casos reales",
        trainB4: "Ingeniería social: cómo manipulan los atacantes y cómo evitarlo",
        trainB5: "Buenas prácticas de contraseñas, dispositivos y privacidad",
        adLabel: "Publicidad",
        coursesTitle: "Cursos destacados",
        courseDone: "Curso completado", ytPlay: "Ver video", navBook: "Agenda", hireBook: "Agenda una llamada",
        cs50xDesc: "Fundamentos de ciencias de la computación: algoritmos, estructuras de datos, memoria, C, Python, SQL y desarrollo web.",
        cs50pDesc: "Programación en Python: funciones, condicionales, bucles, excepciones, bibliotecas, pruebas unitarias, expresiones regulares y programación orientada a objetos.",
        cvGenTitle: "CV completo",
        cvGenDesc: "Mi trayectoria completa: más de 10 años en inteligencia artificial, desarrollo full-stack y la nube, incluida mi experiencia en Amazon.",
        cvGenView: "Ver CV completo",
        postsLabel: "Posts",
        postsHeadline: "Mis publicaciones",
        postsAll: "Ver todas las publicaciones",
        linkCopied: "¡Enlace copiado!",
        appsHeadline: "Apps que he creado",
        footerPrivacy: "Política de privacidad",
        groupApps: "Apps para celular, Windows y navegador",
        pReadPost: "Leer la publicación",
        pCathashKind: "App · Teclado",
        pCathashDesc: "Teclado para Android sin permiso de Internet: corrector, traducción con IA dentro del celular, cifrado de mensajes, emojis, stickers y letras con estilo.",
        pCathashTag1: "Privacidad",
        pCathashTag2: "IA sin conexión",
        pAlejandriaKind: "App · Notas y bases de datos",
        pAlejandriaDesc: "Biblioteca privada de notas, bases de datos y chats, todo cifrado. Importa desde Notion, Telegram, Obsidian y Markdown.",
        pAlejandriaTag1: "Notion",
        pAlejandriaTag2: "Cifrado",
        pMatrixKind: "App · Archivos",
        pMatrixDesc: "Explorador de archivos con aspecto de Windows y estética Matrix: árbol de carpetas, miniaturas y una bóveda cifrada para tus archivos privados.",
        pMatrixTag1: "Android",
        pMatrixTag2: "Bóveda cifrada"
    },
    en: {
        label: 'ES',
        name: 'Jafet Brito',
        title: 'Cybersecurity Specialist & Software Engineer',
        sites: 'Projects',
        blog: 'Blog & Thoughts',
        status: 'System Status: Optimal. Reality encryption active. 🛡️',
        badge: 'Available for projects',
        pillSec: "Cybersecurity",
        pillAi: "Artificial Intelligence",
        pillAuto: "Automation",
        pillSoft: "Custom Software",
        pillWeb: "Web Development",
        heroHeadline: "I protect your business and build the technology that makes it grow.",
        heroText: "I'm a cybersecurity specialist and software engineer. I help businesses, entrepreneurs and individuals protect their information, automate their work with artificial intelligence and turn their ideas into real software and apps: secure, fast and custom-built.",
        heroMission: "My mission is simple: build a safer digital world, starting with the people who use it.",
        heroCtaServices: "See services",
        heroCtaContact: "Let's talk about your project",
        secB1: "Penetration testing for websites, applications and networks",
        secB2: "Security audits and vulnerability assessments",
        secB3: "Clear reports with prioritized risks and how to fix them",
        secB4: "Secure configuration of servers and systems (hardening)",
        secB5: "Phishing and online fraud prevention for your team",
        secTitle: "Cybersecurity & Pentesting",
        secTag: "I find the vulnerabilities before attackers do.",
        secDesc: "One attack can cost you money, customers and reputation. I test your security the way a real attacker would and give you a clear plan to fix every weakness, explained without jargon.",
        aiB1: "Chatbots and virtual assistants that serve your customers 24/7",
        aiB2: "AI agents that handle tasks from start to finish",
        aiB3: "AI trained on your company's own information",
        aiB4: "Document analysis and automatic data extraction",
        aiB5: "AI model integration into your existing systems",
        aiTitle: "Artificial Intelligence",
        aiTag: "Put AI to work for your business.",
        aiDesc: "AI is already a competitive advantage. I design practical AI solutions that serve your customers, analyze information and complete entire tasks for you.",
        autoB1: "Automated invoices, reports, quotes and emails",
        autoB2: "Connect your apps: CRM, WhatsApp, email and spreadsheets",
        autoB3: "Workflows that run without human intervention",
        autoB4: "Automatic customer follow-ups and notifications",
        autoB5: "Business automation platforms with Rubics Digital Solutions",
        autoTitle: "Process Automation",
        autoTag: "Let repetitive work run on its own.",
        autoDesc: "If your team spends hours copying data, sending emails or building reports, that can be automated. Less manual work, fewer errors and more time for what grows your business.",
        softB1: "Management systems: customers (CRM), inventory, appointments and quotes",
        softB2: "Web and mobile applications",
        softB3: "Complete SaaS platforms",
        softB4: "Real-time dashboards and reports",
        softB5: "Tools for entrepreneurs and personal projects",
        softTitle: "Custom Software",
        softTag: "If you can imagine it, I can build it.",
        softDesc: "When no off-the-shelf program fits the way you work, I build one that does. Systems designed around your business or your idea, secure from day one and ready to grow with you.",
        webB1: "Professional websites for businesses and personal brands",
        webB2: "Landing pages focused on winning customers",
        webB3: "Online stores",
        webB4: "SEO and page speed optimization",
        webB5: "Ongoing maintenance and security",
        webTitle: "Web Development",
        webTag: "Your best salesperson, working around the clock.",
        webDesc: "A professional website builds trust and brings you customers while you sleep. I build fast, attractive websites that are optimized to rank on Google and protected against attacks.",
        consB1: "Technology and security assessment of your business",
        consB2: "Step-by-step digital transformation plan",
        consB3: "Tool and vendor selection",
        consB4: "Guidance throughout the entire project",
        consTitle: "Technology Consulting",
        consTag: "Not sure where to start? I'll guide you.",
        consDesc: "I help you make the right decisions before you invest: which technology to use, what to automate first and how to protect what you already have.",
        servicesLabel: "Services",
        servicesHeadline: "What can I do for you or your business?",
        servicesIntro: "End-to-end technology and security solutions: from the first idea to a working system that is protected and ready to grow.",
        whyLabel: "Why work with me?",
        why1Title: "I build and I protect",
        why1Text: "Most developers aren't security experts. I am: everything I build is secure from the start, and everything I protect I understand from the inside.",
        why2Title: "Straight talk",
        why2Text: "No jargon and no fine print. You'll know what will be done, why, and how it benefits your business.",
        why3Title: "Tailored to you",
        why3Text: "Every solution is designed around your goals, your budget and the way you work. Nothing generic.",
        ctaTitle: "Ready to protect and grow your business?",
        ctaText: "Tell me about your idea, your problem or your security concern. I'll reply personally and explain clearly how I can help.",
        ctaEmail: "Send an email",
        ctaTelegram: "Telegram",
        projectsHeadline: "Real work, real results",
        projectsIntro: "Websites, platforms and tools I've designed and built for clients and for my own products. They're all live: go ahead and try them.",
        groupClients: "Clients & company",
        pCcjgTag1: "Website",
        pCcjgTag2: "UX design",
        pCcjgTag3: "Ontario, Canada",
        pCcjgKind: "Client · Website",
        pCcjgDesc: "Website for a commercial cleaning company in Ontario, Canada. Premium design with a before/after effect that shows the result of the service in seconds, plus direct calls to action to win customers.",
        pView: "View project",
        pRubicsTag1: "3D",
        pRubicsTag2: "Tech blog",
        pRubicsTag3: "SEO",
        pRubicsKind: "My company · Website",
        pRubicsDesc: "My cybersecurity, software, websites, apps and SEO company. Immersive 3D experience, a portfolio you can filter by category and a technical security blog.",
        groupProducts: "Own products",
        pOliverTag1: "AI",
        pOliverTag2: "VR world",
        pOliverTag3: "Multilingual",
        pOliverKind: "Own product · Education",
        pOliverDesc: "Immersive learning platform with 80+ courses across 31 categories, a virtual world to explore and 13 AI mascots that guide each student.",
        pForgeTag1: "AI",
        pForgeTag2: "Prompt Engineering",
        pForgeTag3: "Privacy",
        pForgeKind: "Own product · AI",
        pForgeDesc: "Prompt engineering studio with three tools: a semantic builder, an AI agent creator and a quick builder. Your library is stored only in your browser: total privacy.",
        pGatosTag1: "AI",
        pGatosTag2: "Productivity",
        pGatosKind: "Own product · AI",
        pGatosDesc: "Prompt manager to save, rate, search and organize your best AI instructions by category, ready to reuse.",
        pQrKind: "Free tool · QR codes",
        pQrDesc: "Free QR code generator with no sign-up: colors, gradients, logo and frames, automatic check that it scans, bulk creation from CSV, a scanner and downloads in PNG, SVG, JPG, WebP or PDF. Everything is generated in your browser.",
        pQrTag1: "Free tool",
        pQrTag2: "QR codes",
        pQrTag3: "Privacy",
        pMarksKind: "Own product · Productivity",
        pMarksDesc: "Personal bookmark manager with your own account: save, organize and find your favorite links in one place.",
        pMarksTag1: "Productivity",
        pMarksTag2: "Web app",
        pCatvisKind: "Own product · Productivity",
        pCatvisDesc: "An assistant that reminds you of what's pending and syncs across all your computers. Create your account and stop forgetting tasks and commitments.",
        pCatvisTag1: "Productivity",
        pCatvisTag2: "Reminders",
        pCatvisTag3: "Sync",
        ytHeadline: "Learn with me on YouTube",
        ytIntro: "Cybersecurity, programming and reverse engineering explained in a direct, visual way, with no ego.",
        ytIrTag1: "Ethical hacking",
        ytIrTag2: "Cybersecurity",
        ytIrTag3: "Reverse engineering",
        ytIrTag4: "Programming",
        ytIrDesc: "Ethical hacking without the magic: technical documentaries and visual labs on the history of programming languages, the anatomy of famous exploits and the philosophy behind security. Here you learn why things break, not just how.",
        ytSubscribe: "Subscribe",
        ytVisit: "Visit channel",
        ytOaDesc: "The Oliver Academy channel, the online school where every course has its own AI mascot: introductions, lessons and platform news.",
        ytOaTag1: "Education",
        ytOaTag2: "AI",
        ytOaTag3: "Courses",
        profilesLabel: "Learning & profiles",
        profilesHeadline: "Continuous learning you can verify",
        profilesIntro: "My courses, my ethical hacking practice, my professional background and my daily life, one click away.",
        b1Cat: "Cybersecurity",
        b1Title: "🗺️ Complete OSINT & Cybersecurity Roadmap 2026: From Intermediate to Specialist",
        b1Desc: "The blog's most complete route guide: an integrated roadmap covering OSINT, Pentesting/Red Team, and Blue Team/SOC from intermediate level to…",
        bRead: "Read post",
        b2Cat: "OSINT",
        b2Title: "🕵️ OSINT Arsenal 2026: Tools, Dorks & Techniques for Investigators",
        b2Desc: "Intermediate guide to online OSINT tools organized by category: domains and infrastructure, people and social media, images and geolocation. Includes…",
        b3Cat: "AI · Research",
        b3Title: "🧠 AI's Blind Spot: Structural Exploitation in Prompt Engineering",
        b3Desc: "An original research piece introducing the Structural Exploitation Framework (S.E.F.): the attack vector the industry has been ignoring. While…",
        b4Cat: "Social engineering",
        b4Title: "🎭 AI Social Engineering: From Greek Theater to Automated Spear Phishing",
        b4Desc: "A philosophical, sociological, and technical investigation into the evolution of human deception: from 18th-century impostors to the AI-powered Kevin…",
        b5Cat: "Book · Git",
        b5Title: "🐱 Git with Oliver 2026: From Script Kitty to Hacker Cat — The Complete Guide",
        b5Desc: "The most fun Git guide on the internet: Oliver the Hacker Cat saves Script Kitty from getting fired in every chapter while learning Git from zero to…",
        b6Cat: "Book · Python",
        b6Title: "🐍 Augmented Python: The Book the Other 9 Million Didn't Write",
        b6Desc: "The most complete Python book of 2026: from zero to production, with AI integrated in every chapter. Cybersecurity, Data Science, automation, web…",
        blogHeadline: "I share what I know",
        blogIntro: "Guides, research and books on cybersecurity, OSINT and artificial intelligence, explained so anyone can understand them.",
        navServices: "Services",
        navProjects: "Projects",
        navYoutube: "YouTube",
        navProfiles: "Learning",
        navBlog: "Blog",
        navContact: "Hire me",
        pfLiHeadline: "Cybersecurity Specialist & Software Engineer",
        pfLiBtn: "+ Connect",
        pfPlStat: "courses completed",
        pfPlChip1: "Cybersecurity",
        pfPlChip2: "Programming",
        pfPlChip3: "AI",
        pfPlBtn: "See my courses",
        pfThmText: "Real ethical hacking labs where I put my skills to the test.",
        pfThmBtn: "View profile",
        pfHrText: "Coding challenges, algorithms and problem solving to keep my skills sharp.",
        pfHrBtn: "View profile",
        pfIgBio: "Cybersecurity, code and cats 🐱. My daily life and behind-the-scenes of my projects.",
        pfIgPrivate: "Private account · follow me to see my photos",
        pfIgBtn: "Follow",
        langBadge: "Available in 3 languages",
        themeMenu: "Theme",
        themeDark: "Dark",
        themeLight: "Light",
        themeOliver: "Orange",
        pillApps: "Apps",
        appsTitle: "Mobile & web apps",
        appsTag: "Your idea, turned into an app people actually use.",
        appsDesc: "I design and build apps for phones and the web: with user accounts, sync across devices and security from day one. Just like CatVis, Mis Marcadores or Oliver Academy.",
        appsB1: "Apps for Android and iPhone",
        appsB2: "Progressive web apps (PWA) that install like a native app",
        appsB3: "User accounts, databases and cloud sync",
        appsB4: "Integration with AI, WhatsApp and your current systems",
        appsB5: "Mobile-first design",
        appsNote: "Have an idea for an app? We also build complete applications: from designing the screens to launching them and keeping them running.",
        appsNoteCta: "Tell me your idea",
        promoBadge: "New",
        promoTitle: "Oliver Academy is now open 🐱",
        promoText: "My online school: 80+ courses, each with its own AI mascot that guides you lesson by lesson. Create a free account and try the first lessons of every course.",
        promoCta: "Try it free",
        promoYt: "Watch the channel",
        promoClose: "Not now",
        hireLabel: "Hire me",
        hireTitle: "Have a business or a project in mind?",
        hireText: "Pick whichever channel you prefer and tell me what you need. I'll reply personally with a clear proposal. No strings attached.",
        hireEmailBtn: "Send me an email",
        hireQrTitle: "Scan to save my contact",
        hireQrText: "Point your phone camera at the code and my contact card goes straight into your address book.",
        hireVcf: "Download contact (.vcf)",
        hireQrMade: "Code made with QR JB",
        navCv: "Resume",
        navMenu: "Menu",
        cvLabel: "Resume",
        cvHeadline: "My resume, tailored to what you need",
        cvIntro: "My full resume plus three versions focused on each specialty, in English, Spanish and French.",
        cvSecTitle: "Cybersecurity",
        cvSecDesc: "Pentesting, audits, ethical hacking and defensive security.",
        cvEngTitle: "Software engineering",
        cvEngDesc: "Software development, websites, apps and custom systems.",
        cvAiTitle: "Artificial intelligence",
        cvAiDesc: "Agents, automation, prompt engineering and AI model integration.",
        footerMade: "Created by",
        statusLines: ["System Status: Optimal. Reality encryption active. 🛡️", "Scanning for vulnerabilities… 0 threats found ✅", "Compiling ideas into code… 100% ✔", "Oliver 🐱 checking the firewall… all clear.", "Training AI models with coffee ☕…", "Encrypted connection established 🔐 Welcome."],
        cvView: "View resume",
        blogAll: "See the full blog at jafetbrito.blog",
        pGuardianKind: "Own product · Cybersecurity",
        pGuardianDesc: "Personal security assistant: check how well your computer, phone, network, passwords and backups are protected with step-by-step checklists, explained in plain and technical language, with separate notes for you and your IT team. Everything stays on your device.",
        pGuardianTag1: "Cybersecurity",
        pGuardianTag2: "Audit",
        pGuardianTag3: "Privacy",
        heroHumanLead: "Security isn't just technology: it's people.",
        heroHumanText: "Most attacks don't break a system; they trick a person: an urgent email, a call that sounds legitimate, a link that looks trustworthy. That's why my work doesn't stop at the code. I explain how attackers think, help you spot their tricks before you fall for them, and build practical tools and training, like phishing simulations and hacking challenges, so you and your team can defend yourselves with confidence and without jargon.",
        trainTitle: "Cybersecurity training",
        trainTag: "Your team, your best defense.",
        trainDesc: "Hands-on workshops and talks so your team can spot a scam before falling for it. They learn how attackers think through real examples and interactive exercises, explained without jargon.",
        trainB1: "Awareness workshops for teams and organizations",
        trainB2: "How to spot phishing, fraud and impersonation",
        trainB3: "Simulations and hands-on exercises based on real cases",
        trainB4: "Social engineering: how attackers manipulate people and how to stop it",
        trainB5: "Good practices for passwords, devices and privacy",
        adLabel: "Advertisement",
        coursesTitle: "Featured courses",
        courseDone: "Course completed", ytPlay: "Watch video", navBook: "Book a call", hireBook: "Book a call",
        cs50xDesc: "Computer science fundamentals: algorithms, data structures, memory, C, Python, SQL and web development.",
        cs50pDesc: "Programming in Python: functions, conditionals, loops, exceptions, libraries, unit tests, regular expressions and object-oriented programming.",
        cvGenTitle: "Full resume",
        cvGenDesc: "My complete background: 10+ years in artificial intelligence, full-stack development and the cloud, including my experience at Amazon.",
        cvGenView: "View full resume",
        postsLabel: "Posts",
        postsHeadline: "Latest posts",
        postsAll: "See all posts",
        linkCopied: "Link copied!",
        appsHeadline: "Apps I have built",
        footerPrivacy: "Privacy policy",
        groupApps: "Apps for mobile, Windows and browser",
        pReadPost: "Read the post",
        pCathashKind: "App · Keyboard",
        pCathashDesc: "Android keyboard with no Internet permission: autocorrect, on-device AI translation, message encryption, emojis, stickers and stylish fonts.",
        pCathashTag1: "Privacy",
        pCathashTag2: "Offline AI",
        pAlejandriaKind: "App · Notes & databases",
        pAlejandriaDesc: "Private library of notes, databases and chats, all encrypted. Imports from Notion, Telegram, Obsidian and Markdown.",
        pAlejandriaTag1: "Notion",
        pAlejandriaTag2: "Encryption",
        pMatrixKind: "App · Files",
        pMatrixDesc: "File manager that looks like Windows with a Matrix aesthetic: folder tree, thumbnails and an encrypted vault for your private files.",
        pMatrixTag1: "Android",
        pMatrixTag2: "Encrypted vault"
    },
    fr: {
        label: "FR",
        name: "Jafet Brito",
        title: "Spécialiste en cybersécurité et ingénieur logiciel",
        sites: "Projets",
        blog: "Blog & publications",
        status: "État du système : optimal. Chiffrement de la réalité actif. 🛡️",
        badge: "Disponible pour des projets",
        pillSec: "Cybersécurité",
        pillAi: "Intelligence artificielle",
        pillAuto: "Automatisation",
        pillSoft: "Logiciel sur mesure",
        pillWeb: "Développement web",
        heroHeadline: "Je protège votre entreprise et je crée la technologie qui la fait grandir.",
        heroText: "Je suis spécialiste en cybersécurité et ingénieur logiciel. J'aide les entreprises, les entrepreneurs et les particuliers à protéger leurs informations, à automatiser leur travail grâce à l'intelligence artificielle et à transformer leurs idées en logiciels et applications concrets : sécurisés, rapides et sur mesure.",
        heroMission: "Ma mission est simple : bâtir un monde numérique plus sûr, en commençant par les personnes qui l'utilisent.",
        heroCtaServices: "Voir les services",
        heroCtaContact: "Parlons de votre projet",
        secB1: "Tests d'intrusion (pentesting) de sites web, d'applications et de réseaux",
        secB2: "Audits de sécurité et analyses de vulnérabilités",
        secB3: "Rapports clairs avec les risques classés par priorité et comment les corriger",
        secB4: "Configuration sécurisée des serveurs et des systèmes (hardening)",
        secB5: "Prévention du phishing et de la fraude en ligne pour votre équipe",
        secTitle: "Cybersécurité et pentesting",
        secTag: "Je trouve les failles avant les attaquants.",
        secDesc: "Une attaque peut vous coûter de l'argent, des clients et votre réputation. J'évalue votre sécurité comme le ferait un véritable attaquant et je vous remets un plan clair pour corriger chaque faille, expliqué sans jargon.",
        aiB1: "Chatbots et assistants virtuels qui servent vos clients 24 h/24, 7 j/7",
        aiB2: "Agents d'IA qui réalisent des tâches de bout en bout",
        aiB3: "IA entraînée avec les informations de votre entreprise",
        aiB4: "Analyse de documents et extraction automatique de données",
        aiB5: "Intégration de modèles d'IA dans vos systèmes actuels",
        aiTitle: "Intelligence artificielle",
        aiTag: "Mettez l'IA au travail pour votre entreprise.",
        aiDesc: "L'intelligence artificielle est déjà un avantage concurrentiel. Je conçois des solutions d'IA concrètes qui servent vos clients, analysent l'information et accomplissent des tâches entières à votre place.",
        autoB1: "Automatisation des factures, rapports, devis et e-mails",
        autoB2: "Connexion de vos applications : CRM, WhatsApp, e-mail et tableurs",
        autoB3: "Des flux de travail qui fonctionnent sans intervention humaine",
        autoB4: "Suivi et notifications automatiques pour vos clients",
        autoB5: "Plateformes d'automatisation d'entreprise avec Rubics Digital Solutions",
        autoTitle: "Automatisation des processus",
        autoTag: "Laissez le travail répétitif se faire tout seul.",
        autoDesc: "Si votre équipe perd des heures à copier des données, envoyer des e-mails ou préparer des rapports, tout cela peut être automatisé. Moins de travail manuel, moins d'erreurs et plus de temps pour ce qui fait grandir votre entreprise.",
        softB1: "Systèmes de gestion : clients (CRM), stocks, rendez-vous et devis",
        softB2: "Applications web et mobiles",
        softB3: "Plateformes SaaS complètes",
        softB4: "Tableaux de bord et rapports en temps réel",
        softB5: "Outils pour entrepreneurs et projets personnels",
        softTitle: "Logiciel sur mesure",
        softTag: "Si vous pouvez l'imaginer, je peux le construire.",
        softDesc: "Quand aucun logiciel ne s'adapte à votre façon de travailler, j'en crée un qui le fait. Des systèmes conçus autour de votre entreprise ou de votre idée, sécurisés dès le premier jour et prêts à grandir avec vous.",
        webB1: "Sites professionnels pour entreprises et marques personnelles",
        webB2: "Pages d'atterrissage conçues pour gagner des clients",
        webB3: "Boutiques en ligne",
        webB4: "Optimisation SEO et vitesse de chargement",
        webB5: "Maintenance et sécurité continues",
        webTitle: "Développement web",
        webTag: "Votre meilleur vendeur, disponible 24 h/24.",
        webDesc: "Un site web professionnel inspire confiance et vous apporte des clients pendant que vous dormez. Je crée des sites rapides, attrayants, optimisés pour Google et protégés contre les attaques.",
        consB1: "Diagnostic technologique et de sécurité de votre entreprise",
        consB2: "Plan de transformation numérique étape par étape",
        consB3: "Choix des outils et des fournisseurs",
        consB4: "Accompagnement tout au long du projet",
        consTitle: "Conseil technologique",
        consTag: "Vous ne savez pas par où commencer ? Je vous guide.",
        consDesc: "Je vous aide à prendre les bonnes décisions avant d'investir : quelle technologie utiliser, quoi automatiser en premier et comment protéger ce que vous avez déjà.",
        servicesLabel: "Services",
        servicesHeadline: "Que puis-je faire pour vous ou votre entreprise ?",
        servicesIntro: "Des solutions technologiques et de sécurité de A à Z : de l'idée à un système fonctionnel, protégé et prêt à grandir.",
        whyLabel: "Pourquoi travailler avec moi ?",
        why1Title: "Je construis et je protège",
        why1Text: "La plupart des développeurs ne sont pas experts en sécurité. Moi, si : tout ce que je construis est protégé dès le départ, et tout ce que je protège, je le comprends de l'intérieur.",
        why2Title: "Je parle clairement",
        why2Text: "Sans jargon ni petits caractères. Vous saurez ce qui sera fait, pourquoi et comment cela profite à votre entreprise.",
        why3Title: "Fait sur mesure",
        why3Text: "Chaque solution est conçue selon vos objectifs, votre budget et votre façon de travailler. Rien de générique.",
        ctaTitle: "Prêt à protéger et faire grandir votre entreprise ?",
        ctaText: "Parlez-moi de votre idée, de votre problème ou de votre question de sécurité. Je vous réponds personnellement et vous explique clairement comment je peux vous aider.",
        ctaEmail: "Envoyer un e-mail",
        ctaTelegram: "Telegram",
        projectsHeadline: "Du vrai travail, de vrais résultats",
        projectsIntro: "Sites, plateformes et outils que j'ai conçus et développés pour des clients et pour mes propres produits. Ils sont tous en ligne : allez-y, essayez-les.",
        groupClients: "Clients et entreprise",
        pCcjgTag1: "Site web",
        pCcjgTag2: "Design UX",
        pCcjgTag3: "Ontario, Canada",
        pCcjgKind: "Client · Site web",
        pCcjgDesc: "Site web pour une entreprise de nettoyage commercial en Ontario, au Canada. Design haut de gamme avec un effet avant/après qui montre le résultat du service en quelques secondes et des appels à l'action directs pour gagner des clients.",
        pView: "Voir le projet",
        pRubicsTag1: "3D",
        pRubicsTag2: "Blog technique",
        pRubicsTag3: "SEO",
        pRubicsKind: "Mon entreprise · Site web",
        pRubicsDesc: "Mon entreprise de cybersécurité, de logiciels, de sites web, d'applications et de SEO. Expérience 3D immersive, portfolio filtrable par catégorie et blog technique sur la sécurité.",
        groupProducts: "Produits maison",
        pOliverTag1: "IA",
        pOliverTag2: "Monde VR",
        pOliverTag3: "Multilingue",
        pOliverKind: "Produit maison · Éducation",
        pOliverDesc: "Plateforme d'apprentissage immersive avec plus de 80 cours dans 31 catégories, un monde virtuel à explorer et 13 mascottes IA qui accompagnent chaque élève.",
        pForgeTag1: "IA",
        pForgeTag2: "Prompt engineering",
        pForgeTag3: "Confidentialité",
        pForgeKind: "Produit maison · IA",
        pForgeDesc: "Studio d'ingénierie de prompts avec trois outils : un constructeur sémantique, un créateur d'agents IA et un constructeur rapide. Votre bibliothèque reste uniquement dans votre navigateur : confidentialité totale.",
        pGatosTag1: "IA",
        pGatosTag2: "Productivité",
        pGatosKind: "Produit maison · IA",
        pGatosDesc: "Gestionnaire de prompts pour enregistrer, noter, rechercher et classer par catégorie vos meilleures instructions d'IA, prêtes à être réutilisées.",
        pQrKind: "Outil gratuit · Codes QR",
        pQrDesc: "Générateur de codes QR gratuit et sans inscription : couleurs, dégradés, logo et cadres, vérification automatique de la lisibilité, création en masse depuis un CSV, scanner et téléchargement en PNG, SVG, JPG, WebP ou PDF. Tout est généré dans votre navigateur.",
        pQrTag1: "Outil gratuit",
        pQrTag2: "Codes QR",
        pQrTag3: "Confidentialité",
        pMarksKind: "Produit maison · Productivité",
        pMarksDesc: "Gestionnaire de favoris personnel avec votre propre compte : enregistrez, organisez et retrouvez vos liens préférés au même endroit.",
        pMarksTag1: "Productivité",
        pMarksTag2: "Application web",
        pCatvisKind: "Produit maison · Productivité",
        pCatvisDesc: "Un assistant qui vous rappelle ce qui est en attente et se synchronise sur tous vos ordinateurs. Créez votre compte et n'oubliez plus vos tâches ni vos engagements.",
        pCatvisTag1: "Productivité",
        pCatvisTag2: "Rappels",
        pCatvisTag3: "Synchronisation",
        ytHeadline: "Apprenez avec moi sur YouTube",
        ytIntro: "Cybersécurité, programmation et rétro-ingénierie expliquées de façon directe, visuelle et sans ego.",
        ytIrTag1: "Hacking éthique",
        ytIrTag2: "Cybersécurité",
        ytIrTag3: "Rétro-ingénierie",
        ytIrTag4: "Programmation",
        ytIrDesc: "Le hacking éthique sans magie : documentaires techniques et laboratoires visuels sur l'histoire des langages, l'anatomie des exploits les plus célèbres et la philosophie de la sécurité. Ici, vous comprenez pourquoi une faille existe, pas seulement comment l'exploiter.",
        ytSubscribe: "S'abonner",
        ytVisit: "Voir la chaîne",
        ytOaDesc: "La chaîne d'Oliver Academy, l'école en ligne où chaque cours a sa propre mascotte IA : présentations, cours et nouveautés de la plateforme.",
        ytOaTag1: "Éducation",
        ytOaTag2: "IA",
        ytOaTag3: "Cours",
        profilesLabel: "Formation et profils",
        profilesHeadline: "Un apprentissage continu que vous pouvez vérifier",
        profilesIntro: "Mes cours, ma pratique du hacking éthique, mon parcours professionnel et mon quotidien, en un clic.",
        b1Cat: "Cybersécurité",
        b1Title: "🗺️ Feuille de route complète OSINT et cybersécurité 2026 : de l'intermédiaire au spécialiste",
        b1Desc: "Le guide de parcours le plus complet du blog : une feuille de route intégrée couvrant l'OSINT, le pentesting/Red Team et la Blue Team/SOC, du niveau intermédiaire…",
        bRead: "Lire l'article",
        b2Cat: "OSINT",
        b2Title: "🕵️ Arsenal OSINT 2026 : outils, dorks et techniques pour enquêteurs",
        b2Desc: "Guide intermédiaire des outils OSINT en ligne classés par catégorie : domaines et infrastructure, personnes et réseaux sociaux, images et géolocalisation…",
        b3Cat: "IA · Recherche",
        b3Title: "🧠 L'angle mort de l'IA : l'exploitation structurelle en prompt engineering",
        b3Desc: "Une recherche originale qui présente le Cadre d'exploitation structurelle (F.E.E.) : le vecteur d'attaque que l'industrie ignore…",
        b4Cat: "Ingénierie sociale",
        b4Title: "🎭 L'ingénierie sociale de l'IA : du théâtre grec au spear phishing automatisé",
        b4Desc: "Une enquête philosophique, sociologique et technique sur l'évolution de la tromperie humaine : des imposteurs du XVIIIe siècle à l'IA…",
        b5Cat: "Livre · Git",
        b5Title: "🐱 Git avec Oliver 2026 : de Script Kitty à Hacker Cat — le guide complet",
        b5Desc: "Le guide Git le plus amusant d'internet : Oliver the Hacker Cat sauve Script Kitty du licenciement à chaque chapitre tout en apprenant Git de zéro…",
        b6Cat: "Livre · Python",
        b6Title: "🐍 Python augmenté : le livre que les 9 millions d'autres n'ont pas écrit",
        b6Desc: "Le livre Python le plus complet de 2026 : de zéro à la production, avec l'IA intégrée dans chaque chapitre. Cybersécurité, data science, automatisation, web…",
        blogHeadline: "Je partage ce que je sais",
        blogIntro: "Guides, recherches et livres sur la cybersécurité, l'OSINT et l'intelligence artificielle, expliqués pour que tout le monde les comprenne.",
        navServices: "Services",
        navProjects: "Projets",
        navYoutube: "YouTube",
        navProfiles: "Formation",
        navBlog: "Blog",
        navContact: "Engagez-moi",
        pfLiHeadline: "Spécialiste en cybersécurité et ingénieur logiciel",
        pfLiBtn: "+ Se connecter",
        pfPlStat: "cours validés",
        pfPlChip1: "Cybersécurité",
        pfPlChip2: "Programmation",
        pfPlChip3: "IA",
        pfPlBtn: "Voir mes cours",
        pfThmText: "De vrais laboratoires de hacking éthique où je mets mes compétences à l'épreuve.",
        pfThmBtn: "Voir le profil",
        pfHrText: "Défis de programmation, algorithmes et résolution de problèmes pour garder mes compétences affûtées.",
        pfHrBtn: "Voir le profil",
        pfIgBio: "Cybersécurité, code et chats 🐱. Mon quotidien et les coulisses de mes projets.",
        pfIgPrivate: "Compte privé · suivez-moi pour voir mes photos",
        pfIgBtn: "Suivre",
        langBadge: "Disponible en 3 langues",
        themeMenu: "Thème",
        themeDark: "Sombre",
        themeLight: "Clair",
        themeOliver: "Orange",
        pillApps: "Applications",
        appsTitle: "Applications mobiles et web",
        appsTag: "Votre idée transformée en une application que les gens utilisent.",
        appsDesc: "Je conçois et développe des applications pour mobile et pour le web : comptes utilisateurs, synchronisation entre appareils et sécurité dès le premier jour. Comme CatVis, Mis Marcadores ou Oliver Academy.",
        appsB1: "Applications pour Android et iPhone",
        appsB2: "Applications web progressives (PWA) qui s'installent comme une application",
        appsB3: "Comptes utilisateurs, bases de données et synchronisation dans le cloud",
        appsB4: "Intégration avec l'IA, WhatsApp et vos systèmes actuels",
        appsB5: "Conception pensée d'abord pour le mobile",
        appsNote: "Vous avez une idée d'application ? Nous développons aussi des applications complètes : de la conception des écrans jusqu'à leur mise en ligne et leur maintenance.",
        appsNoteCta: "Parlez-moi de votre idée",
        promoBadge: "Nouveau",
        promoTitle: "Oliver Academy est ouverte 🐱",
        promoText: "Mon école en ligne : plus de 80 cours, chacun avec sa propre mascotte IA qui vous accompagne leçon après leçon. Créez un compte gratuit et essayez les premières leçons de chaque cours.",
        promoCta: "Essayer gratuitement",
        promoYt: "Voir la chaîne",
        promoClose: "Plus tard",
        hireLabel: "Engagez-moi",
        hireTitle: "Vous avez une entreprise ou un projet en tête ?",
        hireText: "Choisissez le moyen qui vous convient et dites-moi ce dont vous avez besoin. Je vous réponds personnellement avec une proposition claire. Sans engagement.",
        hireEmailBtn: "Écrivez-moi un e-mail",
        hireQrTitle: "Scannez pour enregistrer mon contact",
        hireQrText: "Pointez l'appareil photo de votre téléphone vers le code : ma carte de contact s'ajoute à votre répertoire.",
        hireVcf: "Télécharger le contact (.vcf)",
        hireQrMade: "Code créé avec QR JB",
        navCv: "CV",
        navMenu: "Menu",
        cvLabel: "CV",
        cvHeadline: "Mon CV, selon ce que vous recherchez",
        cvIntro: "Mon CV complet et trois versions centrées sur chaque spécialité, en anglais, espagnol et français.",
        cvSecTitle: "Cybersécurité",
        cvSecDesc: "Pentesting, audits, hacking éthique et sécurité défensive.",
        cvEngTitle: "Ingénierie logicielle",
        cvEngDesc: "Développement logiciel, sites web, applications et systèmes sur mesure.",
        cvAiTitle: "Intelligence artificielle",
        cvAiDesc: "Agents, automatisation, prompt engineering et intégration de modèles d'IA.",
        footerMade: "Créé par",
        statusLines: ["État du système : optimal. Chiffrement de la réalité actif. 🛡️", "Analyse des vulnérabilités… 0 menace détectée ✅", "Compilation des idées en code… 100 % ✔", "Oliver 🐱 vérifie le pare-feu… tout est en ordre.", "Entraînement des modèles d'IA au café ☕…", "Connexion chiffrée établie 🔐 Bienvenue."],
        cvView: "Voir le CV",
        blogAll: "Voir tout le blog sur jafetbrito.blog",
        pGuardianKind: "Produit maison · Cybersécurité",
        pGuardianDesc: "Assistant de sécurité personnel : vérifiez le niveau de protection de votre ordinateur, téléphone, réseau, mots de passe et sauvegardes grâce à des listes de contrôle étape par étape, expliquées en langage simple et technique, avec des notes séparées pour vous et votre équipe informatique. Tout reste sur votre appareil.",
        pGuardianTag1: "Cybersécurité",
        pGuardianTag2: "Audit",
        pGuardianTag3: "Confidentialité",
        heroHumanLead: "La sécurité, ce n'est pas que de la technologie : ce sont des personnes.",
        heroHumanText: "La plupart des attaques ne cassent pas un système, elles trompent une personne : un e-mail urgent, un appel qui semble légitime, un lien qui inspire confiance. C'est pourquoi mon travail ne s'arrête pas au code. Je vous explique comment pensent les attaquants, je vous aide à reconnaître leurs pièges avant d'y tomber et je crée des outils et des formations pratiques, comme des simulations d'hameçonnage et des défis de hacking, pour que vous et votre équipe puissiez vous défendre avec confiance et sans jargon.",
        trainTitle: "Formation en cybersécurité",
        trainTag: "Votre équipe, votre meilleure défense.",
        trainDesc: "Des ateliers et des conférences pratiques pour que votre équipe reconnaisse une arnaque avant de tomber dans le piège. Elle apprend comment pensent les attaquants grâce à des exemples réels et des exercices interactifs, expliqués sans jargon.",
        trainB1: "Ateliers de sensibilisation pour les équipes et les organisations",
        trainB2: "Comment repérer l'hameçonnage, la fraude et l'usurpation d'identité",
        trainB3: "Simulations et exercices pratiques basés sur des cas réels",
        trainB4: "Ingénierie sociale : comment les attaquants manipulent et comment l'éviter",
        trainB5: "Bonnes pratiques pour les mots de passe, les appareils et la vie privée",
        adLabel: "Publicité",
        coursesTitle: "Cours suivis",
        courseDone: "Cours terminé", ytPlay: "Voir la vidéo", navBook: "Rendez-vous", hireBook: "Prendre rendez-vous",
        cs50xDesc: "Fondamentaux de l'informatique : algorithmes, structures de données, mémoire, C, Python, SQL et développement web.",
        cs50pDesc: "Programmation en Python : fonctions, conditions, boucles, exceptions, bibliothèques, tests unitaires, expressions régulières et programmation orientée objet.",
        cvGenTitle: "CV complet",
        cvGenDesc: "Mon parcours complet : plus de 10 ans en intelligence artificielle, développement full-stack et cloud, y compris mon expérience chez Amazon.",
        cvGenView: "Voir le CV complet",
        postsLabel: "Posts",
        postsHeadline: "Mes publications",
        postsAll: "Voir toutes les publications",
        linkCopied: "Lien copié !",
        appsHeadline: "Les applis que j’ai créées",
        footerPrivacy: "Politique de confidentialité",
        groupApps: "Applis mobiles, Windows et navigateur",
        pReadPost: "Lire la publication",
        pCathashKind: "Appli · Clavier",
        pCathashDesc: "Clavier Android sans autorisation Internet : correcteur, traduction IA sur l'appareil, chiffrement des messages, emojis, stickers et polices stylées.",
        pCathashTag1: "Confidentialité",
        pCathashTag2: "IA hors ligne",
        pAlejandriaKind: "Appli · Notes et bases de données",
        pAlejandriaDesc: "Bibliothèque privée de notes, bases de données et discussions, le tout chiffré. Import depuis Notion, Telegram, Obsidian et Markdown.",
        pAlejandriaTag1: "Notion",
        pAlejandriaTag2: "Chiffrement",
        pMatrixKind: "Appli · Fichiers",
        pMatrixDesc: "Gestionnaire de fichiers à l'allure de Windows avec une esthétique Matrix : arborescence, miniatures et coffre chiffré pour vos fichiers privés.",
        pMatrixTag1: "Android",
        pMatrixTag2: "Coffre chiffré"
    }
};

// ---- LOADER ----
const loaderMessages = [
    'Initializing systems...',
    'Encrypting reality...',
    'Loading portfolio...',
    'Deploying experience...',
    'System online.'
];

function runLoader() {
    const bar = document.getElementById('loader-bar');
    const text = document.getElementById('loader-text');
    const loader = document.getElementById('loader');
    let progress = 0;
    let msgIndex = 0;

    const interval = setInterval(() => {
        progress += Math.random() * 18 + 5;
        if (progress >= 100) progress = 100;

        bar.style.width = progress + '%';

        const newIndex = Math.floor((progress / 100) * loaderMessages.length);
        if (newIndex !== msgIndex && newIndex < loaderMessages.length) {
            msgIndex = newIndex;
            text.textContent = loaderMessages[msgIndex];
        }

        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add('hidden');
                setTimeout(() => loader.remove(), 600);
                revealElements();
            }, 300);
        }
    }, 80);
}

// ---- CUSTOM CURSOR ----
function initCursor() {
    const dot = document.getElementById('cursor');
    const outline = document.getElementById('cursor-outline');
    if (!dot || !outline) return;

    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });

    // Smooth outline follow
    function animateOutline() {
        outlineX += (mouseX - outlineX) * 0.12;
        outlineY += (mouseY - outlineY) * 0.12;
        outline.style.left = outlineX + 'px';
        outline.style.top = outlineY + 'px';
        requestAnimationFrame(animateOutline);
    }
    animateOutline();

    // Hover effects on interactive elements
    const hoverables = document.querySelectorAll('a, button, .tilt-card, .cursor-pointer');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => outline.classList.add('hover'));
        el.addEventListener('mouseleave', () => outline.classList.remove('hover'));
    });
}

// ---- MATRIX BACKGROUND ----
function initMatrix() {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=<>?'.split('');
    const fontSize = 14;
    let columns = canvas.width / fontSize;
    let drops = [];

    for (let x = 0; x < columns; x++) { drops[x] = 1; }

    function draw() {
        // Los colores salen de las variables CSS del tema activo
        const theme = getComputedStyle(document.documentElement);

        // Estela que va borrando los caracteres anteriores
        ctx.fillStyle = theme.getPropertyValue('--matrix-trail').trim() || 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = theme.getPropertyValue('--matrix-color').trim() || '#00f3ff';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    setInterval(draw, 50);

    window.addEventListener('resize', () => {
        resizeCanvas();
        columns = canvas.width / fontSize;
        drops = [];
        for (let x = 0; x < columns; x++) { drops[x] = 1; }
    });
}

// ---- 3D TILT ON CARDS ----
function initTilt() {
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(600px) rotateY(0deg) rotateX(0deg) scale(1)';
        });
    });
}

// ---- MAGNETIC BUTTONS ----
function initMagnetic() {
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.35;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
            btn.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0,0) scale(1)';
        });
    });
}

// ---- SCROLL REVEAL ----
function revealElements() {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    els.forEach(el => observer.observe(el));
}

// ---- TYPING EFFECT ----
let typingTimeout1, typingTimeout2;

function typeWriter(elementId, text, speed, onComplete) {
    let i = 0;
    const el = document.getElementById(elementId);
    if (!el) return;
    el.innerHTML = '';

    function type() {
        if (i < text.length) {
            el.innerHTML += text.charAt(i++);
            const t = elementId === 'type-name' ? typingTimeout1 : typingTimeout2;
            if (elementId === 'type-name') typingTimeout1 = setTimeout(type, speed);
            else typingTimeout2 = setTimeout(type, speed);
        } else if (onComplete) {
            onComplete();
        }
    }
    type();
}

function typeTexts() {
    clearTimeout(typingTimeout1);
    clearTimeout(typingTimeout2);
    const nameEl = document.getElementById('type-name');
    if (nameEl) nameEl.classList.add('typing-cursor');

    typeWriter('type-name', texts[currentLang].name, 90, () => {
        const nameEl = document.getElementById('type-name');
        if (nameEl) nameEl.classList.remove('typing-cursor');
        typeWriter('type-title', '> ' + texts[currentLang].title, 35);
    });
}

// ---- PREFERENCIAS (localStorage puede fallar en modo privado) ----
function loadPref(key) {
    try { return localStorage.getItem(key); } catch { return null; }
}

function savePref(key, value) {
    try { localStorage.setItem(key, value); } catch { /* sin almacenamiento: solo se pierde la preferencia */ }
}

// ---- MENÚS DE LA BARRA (idioma y tema) ----
function closeMenus(except) {
    document.querySelectorAll('.nav-menu').forEach(menu => {
        if (menu === except) return;
        menu.hidden = true;
        const toggle = document.querySelector(`[aria-controls="${menu.id}"]`);
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
}

function openMenu(menu) {
    closeMenus(menu);
    menu.hidden = false;
    const toggle = document.querySelector(`[aria-controls="${menu.id}"]`);
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
}

function initMenus() {
    document.querySelectorAll('[data-menu-toggle]').forEach(btn => {
        const menu = document.getElementById(btn.getAttribute('aria-controls'));
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (menu.hidden) openMenu(menu); else closeMenus();
        });
    });
    // Accesos directos que abren un menú (p. ej. la insignia "3 idiomas" del encabezado)
    document.querySelectorAll('[data-menu-open]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openMenu(document.getElementById(btn.dataset.menuOpen));
        });
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.nav-menu')) closeMenus(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenus(); });

    document.querySelectorAll('[data-lang-option]').forEach(a => a.addEventListener('click', () => savePref('lang', a.dataset.langOption)));
    document.querySelectorAll('[data-theme-option]').forEach(b => b.addEventListener('click', () => setTheme(b.dataset.themeOption)));
}

// ---- THEME: dark | light | oliver ----
const THEMES = ['dark', 'light', 'oliver'];

function applyTheme(theme) {
    const html = document.documentElement;
    html.classList.remove('dark', 'light', 'oliver');
    // "oliver" es un tema oscuro: conserva la clase dark para las utilidades dark: de Tailwind
    html.classList.add(theme === 'light' ? 'light' : 'dark');
    if (theme === 'oliver') html.classList.add('oliver');
    html.dataset.theme = theme;
    document.querySelectorAll('[data-theme-option]').forEach(b => {
        b.setAttribute('aria-checked', String(b.dataset.themeOption === theme));
    });
}

function initTheme() {
    const saved = loadPref('theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(THEMES.includes(saved) ? saved : 'light'); // claro por defecto hasta que el usuario elija otro
}

function setTheme(theme) {
    applyTheme(theme);
    savePref('theme', theme);
    closeMenus();
}

// Alterna entre claro y oscuro (atajo)
function toggleTheme() {
    setTheme(document.documentElement.classList.contains('light') ? 'dark' : 'light');
}

// ---- TOP NAV: resalta la sección visible ----
function initNav() {
    // Solo los enlaces a secciones de esta página (#...); "Agenda" lleva a otra página
    const links = [...document.querySelectorAll('.topnav-link[href^="#"]')];
    const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(a => {
                const active = a.getAttribute('href') === '#' + entry.target.id;
                a.classList.toggle('is-active', active);
                if (active) a.parentElement.scrollTo({ left: a.offsetLeft - 24, behavior: 'smooth' });
            });
        });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => observer.observe(s));
}

// ---- ANUNCIO (se muestra una sola vez por anuncio y por visitante) ----
// Para anunciar otra cosa: cambia el contenido de #promo en el HTML y este identificador.
const PROMO_ID = 'oliver-academy-2026-09';

function initPromo() {
    const box = document.getElementById('promo');
    if (!box || loadPref('promo-seen') === PROMO_ID) return;

    const dismiss = () => {
        savePref('promo-seen', PROMO_ID);
        box.classList.remove('is-open');
        setTimeout(() => { box.hidden = true; }, 350);
    };

    setTimeout(() => {
        box.hidden = false;
        requestAnimationFrame(() => box.classList.add('is-open'));
    }, 6000);

    box.querySelectorAll('[data-promo-close]').forEach(b => b.addEventListener('click', dismiss));
    box.querySelectorAll('a').forEach(a => a.addEventListener('click', () => savePref('promo-seen', PROMO_ID)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) dismiss(); });
}

// ---- NAVEGACIÓN RESPONSIVA ----
// Si los enlaces no caben en la barra (sea cual sea el ancho del teléfono), se usa el menú hamburguesa.
function updateNavLayout() {
    const nav = document.querySelector('.topnav');
    if (!nav) return;
    const links = nav.querySelector('.topnav-links');
    nav.classList.remove('is-compact');
    const overflow = links.scrollWidth > links.clientWidth + 1;
    nav.classList.toggle('is-compact', overflow);
    if (!overflow) setNavOpen(false);
}

function setNavOpen(open) {
    const nav = document.querySelector('.topnav');
    const burger = nav && nav.querySelector('.topnav-burger');
    if (!burger) return;
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
}

function initNavLayout() {
    const nav = document.querySelector('.topnav');
    if (!nav) return;
    const burger = nav.querySelector('.topnav-burger');
    burger.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMenus();
        setNavOpen(!nav.classList.contains('is-open'));
    });
    nav.querySelectorAll('.topnav-link').forEach(a => a.addEventListener('click', () => setNavOpen(false)));
    document.addEventListener('click', (e) => { if (!e.target.closest('.topnav')) setNavOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNavOpen(false); });

    updateNavLayout();
    window.addEventListener('resize', updateNavLayout);
    if (document.fonts) document.fonts.ready.then(updateNavLayout);
}

// ---- ESTADO DEL SISTEMA: frases que se escriben y se borran solas ----
let statusTimer;

function runStatus() {
    clearTimeout(statusTimer);
    const el = document.getElementById('status-content');
    if (!el) return;
    const lines = texts[currentLang].statusLines || [texts[currentLang].status];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = lines[0];
        return;
    }

    let line = 0;
    let chars = Array.from(lines[0]); // Array.from respeta los emojis
    let count = 0;
    let deleting = false;

    const tick = () => {
        if (!deleting) {
            count++;
            el.textContent = chars.slice(0, count).join('');
            if (count >= chars.length) {
                deleting = true;
                statusTimer = setTimeout(tick, 2600);
                return;
            }
            statusTimer = setTimeout(tick, 40);
        } else {
            count--;
            el.textContent = chars.slice(0, count).join('');
            if (count <= 0) {
                deleting = false;
                line = (line + 1) % lines.length;
                chars = Array.from(lines[line]);
                statusTimer = setTimeout(tick, 400);
                return;
            }
            statusTimer = setTimeout(tick, 16);
        }
    };
    el.textContent = '';
    tick();
}

// ---- BARRA EN MÓVIL: se esconde al bajar y reaparece al subir o al llegar arriba ----
function initNavAutoHide() {
    const nav = document.querySelector('.topnav');
    if (!nav) return;
    const mobile = window.matchMedia('(max-width: 767px)');
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
        ticking = false;
        const y = window.scrollY;
        const menuOpen = nav.classList.contains('is-open') || [...nav.querySelectorAll('.nav-menu')].some(m => !m.hidden);
        if (!mobile.matches || y < 80 || menuOpen) nav.classList.remove('is-hidden');
        else if (y > lastY + 6) nav.classList.add('is-hidden');
        else if (y < lastY - 6) nav.classList.remove('is-hidden');
        if (Math.abs(y - lastY) > 6 || y < 80) lastY = y;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
}

// ---- CAROUSELS ----
function setupCarousel(track) {
    const buttons = document.querySelectorAll(`.carousel-btn[data-target="${track.id}"]`);
    const [prev, next] = buttons;

    const update = () => {
        const max = track.scrollWidth - track.clientWidth;
        const overflow = max > 4;
        buttons.forEach(b => { b.hidden = !overflow; });
        prev.disabled = track.scrollLeft <= 4;
        next.disabled = track.scrollLeft >= max - 4;
    };

    buttons.forEach(btn => btn.addEventListener('click', () => {
        track.scrollBy({ left: Number(btn.dataset.dir) * track.clientWidth * 0.85 });
    }));

    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
}

function initCarousels() {
    document.querySelectorAll('.carousel-track').forEach(setupCarousel);
}

// ---- ANUNCIOS (Google AdSense): cada bloque se activa solo si tiene su data-ad-slot ----
// En la vista previa local (localhost) los bloques sin ID se muestran como espacio reservado.
function initAds() {
    const preview = ['localhost', '127.0.0.1'].includes(location.hostname);
    document.querySelectorAll('.ad-slot').forEach(slot => {
        const ins = slot.querySelector('ins.adsbygoogle');
        if (ins && ins.dataset.adSlot) {
            try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch { slot.remove(); }
        } else if (preview) {
            slot.classList.add('ad-slot--preview');
        } else {
            slot.remove();
        }
    });
}

// ---- COMPARTIR POSTS: menú nativo del celular o copiar el enlace ----
// ---- SHORTS DE YOUTUBE: se abren en una ventana con el reproductor (solo se carga al tocarlos) ----
function initYtEmbeds() {
    const shorts = document.querySelectorAll('.yt-short');
    if (!shorts.length) return;
    const modal = document.createElement('dialog');
    modal.className = 'yt-modal';
    modal.innerHTML = '<div class="yt-modal-frame"></div><button type="button" class="yt-modal-close" aria-label="' + ({ es: 'Cerrar', en: 'Close', fr: 'Fermer' }[currentLang] || 'Close') + '">✕</button>';
    document.body.appendChild(modal);
    const frame = modal.querySelector('.yt-modal-frame');
    const close = () => { modal.close(); };
    modal.addEventListener('close', () => { frame.replaceChildren(); });
    modal.querySelector('.yt-modal-close').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    shorts.forEach(btn => btn.addEventListener('click', () => {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.ytId}?autoplay=1&playsinline=1&rel=0`;
        iframe.title = 'YouTube';
        iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        iframe.allowFullscreen = true;
        frame.replaceChildren(iframe);
        modal.showModal();
    }));
}

function initShare() {
    document.querySelectorAll('[data-share]').forEach(btn => btn.addEventListener('click', async () => {
        const url = btn.dataset.share;
        try {
            if (navigator.share) { await navigator.share({ url, title: btn.dataset.shareTitle || document.title }); return; }
        } catch { return; }
        try { await navigator.clipboard.writeText(url); } catch { /* sin portapapeles */ }
        const label = btn.querySelector('span');
        const before = label.textContent;
        label.textContent = texts[currentLang].linkCopied;
        setTimeout(() => { label.textContent = before; }, 1800);
    }));
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
    runLoader();
    initTheme();
    initMenus();
    initCursor();
    initMatrix();
    initTilt();
    initMagnetic();
    initCarousels();
    initNav();
    initNavLayout();
    initNavAutoHide();
    runStatus();
    initPromo();
    initAds();
    initShare();
    initYtEmbeds();
    typeTexts();
});
