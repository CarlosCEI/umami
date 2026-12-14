<div align="center">

# UMAMI — Alta Cocina Sensorial

**Aplicación web multipágina de estética editorial y lujo contemporáneo desarrollada en HTML5 semántico, CSS3 moderno y JavaScript Vanilla.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Mobile_First-d4af37?style=for-the-badge)

[Ver Demo en Vivo](https://carloscei.github.io/umami/) · [Arquitectura](#arquitectura-del-proyecto) · [Funcionalidades](#funcionalidades-clave)

</div>

---

## Descripción

**UMAMI** es una plataforma web interactiva que simula el ecosistema digital completo de un restaurante gastronómico de fusión japonesa-mediterránea en Madrid. El proyecto está construido sin frameworks ni dependencias externas, demostrando arquitectura modular, manipulación avanzada del DOM, persistencia de datos en cliente y estándares de accesibilidad y SEO técnico.

---

## Arquitectura del Proyecto

```text
umami/
├── css/
│   └── index.css    # Sistema de diseño, variables CSS, grid/flexbox y accesibilidad
├── js/
│   └── app.js       # Motor interactivo: BBDD local, filtros, Canvas PNG, i18n y admin
├── svg/
│   └── favicon.svg  # Identidad visual vectorial para pestaña de navegador
├── index.html       # Portada principal con hero fullscreen, pilares de marca y Schema.org
├── carta.html       # Carta gastronómica, bodega, champagnes y coctelería
├── equipo.html      # Filosofía culinaria, trayectoria del chef y liderazgo de sala
├── reservas.html    # Sistema de reservas accesible con control de aforo en tiempo real
├── admin.html       # Panel operativo de gestión de sala protegido con PIN
├── robots.txt       # Directivas de rastreo para motores de búsqueda
├── sitemap.xml      # Mapa del sitio para indexación SEO
└── README.md        # Documentación técnica del proyecto
```

---

## Funcionalidades Clave

* **Motor de Reservas y Disponibilidad (`localStorage`):** Gestión persistente de reservas con cálculo automático de plazas libres por fecha, turno (*Almuerzo* / *Cena*) y zona (*Salón* 20 pax / *Barra Omakase* 8 pax), bloqueando lunes cerrados y turnos completos.
* **Generador de Pase VIP Descargable (`HTML5 Canvas`):** Creación dinámica de comprobantes de reserva en formato PNG de alta resolución con código único y matriz visual tipo QR.
* **Panel de Gestión de Sala (`admin.html`):** Vista privada protegida con PIN (`1234`) con métricas de ocupación en tiempo real, filtros combinados y actualización de estado de mesas (*Confirmada*, *En mesa*, *Completada*, *Cancelada*).
* **Carta Interactiva y Simulador de Cuenta:** Búsqueda instantánea por ingrediente o plato, filtrado por categorías y calculadora flotante de presupuesto estimado al seleccionar platos.
* **Internacionalización Dinámica (`ES / EN`):** Cambio de idioma persistente en toda la interfaz sin dependencias externas.
* **SEO Técnico y Accesibilidad (A11y):** Metadatos Open Graph, datos estructurados JSON-LD (`Schema.org`), etiquetas vinculadas en formularios, navegación por teclado (`:focus-visible`) y soporte para `prefers-reduced-motion`.

---

## Sistema de Diseño

| Token CSS | Valor Hex | Uso Principal |
| :--- | :--- | :--- |
| `--bg-dark` | `#0f0f0f` | Fondo principal del lienzo |
| `--bg-card` | `#171717` | Superficies elevadas, tarjetas, tablas y pie de página |
| `--gold` | `#d4af37` | Acentos de marca, precios, subtítulos y botones primarios |
| `--gold-hover` | `#b5952f` | Estados interactivos y transición de botones |
| `--text-main` | `#f5f5f5` | Tipografía principal y encabezados |
| `--text-muted` | `#9e9e9e` | Descripciones de platos y textos secundarios |
| `--border-subtle` | `#2a2a2a` | Líneas divisorias y bordes de tarjetas |

---

## Instalación y Despliegue

1. Clona este repositorio:
   ```bash
   git clone [https://github.com/carloscei/umami.git](https://github.com/carloscei/umami.git)
   ```
2. Abre `index.html` con **Live Server** o visita directamente la versión publicada en [carloscei.github.io/umami](https://carloscei.github.io/umami/).

---

<div align="center">

</div>