<div align="center">

# UMAMI — Alta Cocina Sensorial

**Sitio web multipágina de estética editorial y lujo contemporáneo diseñado en HTML5 semántico y CSS3 moderno.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Mobile_First-d4af37?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-171717?style=for-the-badge)

[Ver Demo en Vivo](#despliegue) · [Arquitectura](#arquitectura-del-proyecto) · [Sistema de Diseño](#sistema-de-diseño)

</div>

---

## Descripción

**UMAMI** es un proyecto frontend multipágina que simula la presencia digital de un restaurante gastronómico de fusión japonesa-mediterránea. El desarrollo se centra en una arquitectura limpia, libre de dependencias externas y frameworks, priorizando la jerarquía tipográfica, el uso de variables CSS nativas y una experiencia de navegación fluida entre secciones.

---

## Arquitectura del Proyecto

El repositorio sigue una estructura modular en la que cuatro documentos HTML independientes comparten una única hoja de estilos centralizada:

```text
umami-restaurant/
├── index.html       # Portada principal con hero fullscreen y pilares de marca
├── carta.html       # Menú degustación, bodega de vinos, champagnes y coctelería
├── equipo.html      # Filosofía culinaria, trayectoria del chef y métricas clave
├── reservas.html    # Formulario interactivo de reservas, turnos y ubicación
├── style.css        # Hoja de estilos global, variables y reglas responsive
└── README.md        # Documentación del proyecto# umami