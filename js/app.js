document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEY = 'umami_reservations_db_v1';
    const ADMIN_AUTH_KEY = 'umami_admin_session';
    const LANG_KEY = 'umami_lang_v1';
    const ADMIN_PIN = '1234';
    const CAPACITY = {
        salon: 20,
        omakase: 8
    };

    const TRANSLATIONS = {
        es: {
            'Inicio': 'Inicio',
            'Carta': 'Carta',
            'Equipo': 'Equipo',
            'Reservas': 'Reservas',
            'Sala': 'Sala',
            'EXPERIENCIA GASTRONÓMICA': 'EXPERIENCIA GASTRONÓMICA',
            'El arte del quinto sabor': 'El arte del quinto sabor',
            'Fusión contemporánea de técnicas ancestrales japonesas con producto local de temporada.': 'Fusión contemporánea de técnicas ancestrales japonesas con producto local de temporada.',
            'Reservar Mesa': 'Reservar Mesa',
            'Explorar Carta': 'Explorar Carta',
            'Producto de Temporada': 'Producto de Temporada',
            'Trabajamos directamente con lonjas del Cantábrico y productores ecológicos para garantizar la máxima frescura diaria.': 'Trabajamos directamente con lonjas del Cantábrico y productores ecológicos para garantizar la máxima frescura diaria.',
            'Ver menú de temporada →': 'Ver menú de temporada →',
            'Técnica y Vanguardia': 'Técnica y Vanguardia',
            'Maduraciones en seco, fermentaciones propias y cocción precisa a la brasa de carbón binchotan.': 'Maduraciones en seco, fermentaciones propias y cocción precisa a la brasa de carbón binchotan.',
            'Conocer nuestra filosofía →': 'Conocer nuestra filosofía →',
            'Barra Omakase': 'Barra Omakase',
            'Solo ocho asientos frente al chef ejecutivo para vivir un recorrido personalizado de 14 pases irrepetibles.': 'Solo ocho asientos frente al chef ejecutivo para vivir un recorrido personalizado de 14 pases irrepetibles.',
            'Solicitar asiento →': 'Solicitar asiento →',
            'PROPUESTA CULINARIA Y BODEGA': 'PROPUESTA CULINARIA Y BODEGA',
            'Nuestra Carta': 'Nuestra Carta',
            'Alta cocina japonesa de producto, selección de champagnes de añada y coctelería de autor.': 'Alta cocina japonesa de producto, selección de champagnes de añada y coctelería de autor.',
            'Entrantes Fríos y Crudos': 'Entrantes Fríos y Crudos',
            'Nigiris y Selección Omakase': 'Nigiris y Selección Omakase',
            'Brasa Binchotan y Principales': 'Brasa Binchotan y Principales',
            'Postres de Autor': 'Postres de Autor',
            'Carta de Champagne y Espumosos': 'Carta de Champagne y Espumosos',
            'Bodega: Vinos Blancos, Tintos y Sakes': 'Bodega: Vinos Blancos, Tintos y Sakes',
            'Coctelería de Autor y Combinados Premium': 'Coctelería de Autor y Combinados Premium',
            'NUESTRA IDENTIDAD': 'NUESTRA IDENTIDAD',
            'Precisión, fuego y paciencia': 'Precisión, fuego y paciencia',
            'Detrás de cada pase hay un equipo obsesionado con la pureza del sabor.': 'Detrás de cada pase hay un equipo obsesionado con la pureza del sabor.',
            'DIRECCIÓN CULINARIA': 'DIRECCIÓN CULINARIA',
            'Pases en Menú Omakase': 'Pases en Menú Omakase',
            'Estrellas Gastronómicas': 'Estrellas Gastronómicas',
            'Trazabilidad de Origen': 'Trazabilidad de Origen',
            'LIDERAZGO': 'LIDERAZGO',
            'Maestros de Sala y Bodega': 'Maestros de Sala y Bodega',
            'SUMILLER PRINCIPAL': 'SUMILLER PRINCIPAL',
            'JEFE DE PARTIDA SUSHI': 'JEFE DE PARTIDA SUSHI',
            'DIRECTORA DE SALA': 'DIRECTORA DE SALA',
            'ATENCIÓN PERSONALIZADA': 'ATENCIÓN PERSONALIZADA',
            'Reserva tu Mesa': 'Reserva tu Mesa',
            'Aforo limitado a 28 comensales por servicio para garantizar una atención exclusiva.': 'Aforo limitado a 28 comensales por servicio para garantizar una atención exclusiva.',
            'INFORMACIÓN ÚTIL': 'INFORMACIÓN ÚTIL',
            'Horarios y Ubicación': 'Horarios y Ubicación',
            'Servicios': 'Servicios',
            'Alergias e Intolerancias': 'Alergias e Intolerancias',
            'Nombre y apellidos': 'Nombre y apellidos',
            'Correo electrónico': 'Correo electrónico',
            'Fecha': 'Fecha',
            'Turno': 'Turno',
            'Comensales': 'Comensales',
            'Experiencia': 'Experiencia',
            'Notas adicionales': 'Notas adicionales',
            'Confirmar Solicitud': 'Confirmar Solicitud',
            'PANEL OPERATIVO': 'PANEL OPERATIVO',
            'Gestión de Sala y Aforo': 'Gestión de Sala y Aforo',
            'Control interno de reservas, turnos y ocupación en tiempo real.': 'Control interno de reservas, turnos y ocupación en tiempo real.',
            'Acceso Personal': 'Acceso Personal',
            '© 2026 UMAMI Restaurant. Todos los derechos reservados.': '© 2026 UMAMI Restaurant. Todos los derechos reservados.'
        },
        en: {
            'Inicio': 'Home',
            'Carta': 'Menu',
            'Equipo': 'Team',
            'Reservas': 'Reservations',
            'Sala': 'Floor',
            'EXPERIENCIA GASTRONÓMICA': 'GASTRONOMIC EXPERIENCE',
            'El arte del quinto sabor': 'The art of the fifth taste',
            'Fusión contemporánea de técnicas ancestrales japonesas con producto local de temporada.': 'Contemporary fusion of ancestral Japanese techniques with seasonal local produce.',
            'Reservar Mesa': 'Book a Table',
            'Explorar Carta': 'Explore Menu',
            'Producto de Temporada': 'Seasonal Produce',
            'Trabajamos directamente con lonjas del Cantábrico y productores ecológicos para garantizar la máxima frescura diaria.': 'We source directly from Cantabrian fish markets and organic growers to ensure peak daily freshness.',
            'Ver menú de temporada →': 'View seasonal menu →',
            'Técnica y Vanguardia': 'Technique & Avant-Garde',
            'Maduraciones en seco, fermentaciones propias y cocción precisa a la brasa de carbón binchotan.': 'Dry aging, house fermentations, and precision grilling over binchotan white charcoal.',
            'Conocer nuestra filosofía →': 'Discover our philosophy →',
            'Barra Omakase': 'Omakase Counter',
            'Solo ocho asientos frente al chef ejecutivo para vivir un recorrido personalizado de 14 pases irrepetibles.': 'Only eight seats facing the executive chef for an unrepeatable 14-course tasting journey.',
            'Solicitar asiento →': 'Request a seat →',
            'PROPUESTA CULINARIA Y BODEGA': 'CULINARY & CELLAR SELECTION',
            'Nuestra Carta': 'Our Menu',
            'Alta cocina japonesa de producto, selección de champagnes de añada y coctelería de autor.': 'Product-driven Japanese haute cuisine, vintage champagnes, and signature cocktails.',
            'Entrantes Fríos y Crudos': 'Cold & Raw Starters',
            'Nigiris y Selección Omakase': 'Nigiri & Omakase Selection',
            'Brasa Binchotan y Principales': 'Binchotan Grill & Mains',
            'Postres de Autor': 'Signature Desserts',
            'Carta de Champagne y Espumosos': 'Champagne & Sparkling List',
            'Bodega: Vinos Blancos, Tintos y Sakes': 'Cellar: White Wines, Reds & Sake',
            'Coctelería de Autor y Combinados Premium': 'Signature Cocktails & Spirits',
            'NUESTRA IDENTIDAD': 'OUR IDENTITY',
            'Precisión, fuego y paciencia': 'Precision, fire, and patience',
            'Detrás de cada pase hay un equipo obsesionado con la pureza del sabor.': 'Behind every course stands a team dedicated to pure flavor.',
            'DIRECCIÓN CULINARIA': 'CULINARY DIRECTION',
            'Pases en Menú Omakase': 'Omakase Tasting Courses',
            'Estrellas Gastronómicas': 'Gastronomic Stars',
            'Trazabilidad de Origen': 'Origin Traceability',
            'LIDERAZGO': 'LEADERSHIP',
            'Maestros de Sala y Bodega': 'Dining Room & Cellar Masters',
            'SUMILLER PRINCIPAL': 'HEAD SOMMELIER',
            'JEFE DE PARTIDA SUSHI': 'HEAD SUSHI CHEF',
            'DIRECTORA DE SALA': 'DINING ROOM DIRECTOR',
            'ATENCIÓN PERSONALIZADA': 'TAILORED HOSPITALITY',
            'Reserva tu Mesa': 'Book Your Table',
            'Aforo limitado a 28 comensales por servicio para garantizar una atención exclusiva.': 'Limited to 28 guests per service to ensure exclusive attention.',
            'INFORMACIÓN ÚTIL': 'USEFUL INFORMATION',
            'Horarios y Ubicación': 'Hours & Location',
            'Servicios': 'Service Hours',
            'Alergias e Intolerancias': 'Allergies & Dietary Needs',
            'Nombre y apellidos': 'Full name',
            'Correo electrónico': 'Email address',
            'Fecha': 'Date',
            'Turno': 'Seating',
            'Comensales': 'Guests',
            'Experiencia': 'Experience',
            'Notas adicionales': 'Additional notes',
            'Confirmar Solicitud': 'Confirm Booking',
            'PANEL OPERATIVO': 'OPERATIONS PANEL',
            'Gestión de Sala y Aforo': 'Floor & Capacity Management',
            'Control interno de reservas, turnos y ocupación en tiempo real.': 'Internal control of bookings, shifts, and real-time occupancy.',
            'Acceso Personal': 'Staff Access',
            '© 2026 UMAMI Restaurant. Todos los derechos reservados.': '© 2026 UMAMI Restaurant. All rights reserved.'
        }
    };

    const getCurrentLang = () => localStorage.getItem(LANG_KEY) || 'es';

    const t = (esText, enText) => (getCurrentLang() === 'en' ? enText : esText);

    const applyPageTranslations = (lang) => {
        document.documentElement.lang = lang;
        const dict = TRANSLATIONS[lang];
        if (!dict) return;

        const selectors = [
            '.nav-links a',
            '.gold-subtitle',
            '.hero-title',
            '.page-title',
            '.hero-description',
            '.btn-gold',
            '.btn-outline',
            '.card-title',
            '.body-text',
            '.text-link',
            '.category-title',
            '.section-title',
            '.stat-label',
            '.info-heading',
            '.form-label',
            '.copyright',
            '.footer-admin a'
        ];

        document.querySelectorAll(selectors.join(', ')).forEach(el => {
            if (el.children.length > 0) return;
            if (!el.dataset.origText) {
                el.dataset.origText = el.textContent.trim();
            }
            const original = el.dataset.origText;
            if (dict[original]) {
                el.textContent = dict[original];
            }
        });
    };

    const ReservationDB = {
        getAll() {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                const seed = this.createSeedData();
                this.saveAll(seed);
                return seed;
            }
            try {
                return JSON.parse(raw);
            } catch {
                return [];
            }
        },

        saveAll(list) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        },

        createSeedData() {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            if (tomorrow.getDay() === 1) tomorrow.setDate(tomorrow.getDate() + 1);
            const dateStr = tomorrow.toISOString().split('T')[0];

            return [
                {
                    id: 'RES-1001',
                    name: 'Alejandro Ruiz',
                    email: 'alejandro@ejemplo.com',
                    date: dateStr,
                    shift: 'cena',
                    shiftLabel: 'Cena (21:00)',
                    guests: 6,
                    experience: 'omakase',
                    experienceLabel: 'Barra Omakase',
                    notes: 'Sin alergias',
                    status: 'Confirmada'
                },
                {
                    id: 'RES-1002',
                    name: 'Sofía Navarro',
                    email: 'sofia@ejemplo.com',
                    date: dateStr,
                    shift: 'cena',
                    shiftLabel: 'Cena (21:00)',
                    guests: 14,
                    experience: 'salon',
                    experienceLabel: 'Mesa en Salón',
                    notes: 'Aniversario',
                    status: 'Confirmada'
                }
            ];
        },

        getOccupiedSeats(date, shift, experience) {
            return this.getAll()
                .filter(r => r.date === date && r.shift === shift && r.experience === experience && r.status !== 'Cancelada')
                .reduce((sum, r) => sum + Number(r.guests), 0);
        },

        getAvailableSeats(date, shift, experience) {
            const max = CAPACITY[experience] || 20;
            const occupied = this.getOccupiedSeats(date, shift, experience);
            return Math.max(0, max - occupied);
        },

        add(booking) {
            const all = this.getAll();
            all.push({ ...booking, status: booking.status || 'Confirmada' });
            this.saveAll(all);
        },

        updateStatus(id, newStatus) {
            const updated = this.getAll().map(item =>
                item.id === id ? { ...item, status: newStatus } : item
            );
            this.saveAll(updated);
        },

        remove(id) {
            const filtered = this.getAll().filter(r => r.id !== id);
            this.saveAll(filtered);
        }
    };

    const PassGenerator = {
        download(booking) {
            const canvas = document.createElement('canvas');
            canvas.width = 900;
            canvas.height = 460;
            const ctx = canvas.getContext('2d');

            ctx.fillStyle = '#0f0f0f';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#171717';
            ctx.fillRect(24, 24, canvas.width - 48, canvas.height - 48);

            ctx.strokeStyle = '#d4af37';
            ctx.lineWidth = 2;
            ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

            ctx.strokeStyle = '#2a2a2a';
            ctx.lineWidth = 1;
            ctx.strokeRect(34, 34, canvas.width - 68, canvas.height - 68);

            ctx.fillStyle = '#d4af37';
            ctx.font = 'bold 28px "Segoe UI", sans-serif';
            ctx.fillText('U M A M I', 64, 88);

            ctx.fillStyle = '#9e9e9e';
            ctx.font = '13px "Segoe UI", sans-serif';
            ctx.fillText(t('ALTA COCINA SENSORIAL · MADRID', 'SENSORY HAUTE CUISINE · MADRID'), 64, 114);

            ctx.fillStyle = '#d4af37';
            ctx.font = '600 14px "Segoe UI", sans-serif';
            ctx.fillText(`${t('CÓDIGO DE ACCESO', 'ACCESS CODE')}: ${booking.id}`, 64, 165);

            ctx.fillStyle = '#f5f5f5';
            ctx.font = '32px Georgia, serif';
            ctx.fillText(booking.name, 64, 208);

            const formattedDate = booking.date.split('-').reverse().join('/');
            const details = [
                { label: t('FECHA', 'DATE'), value: formattedDate },
                { label: t('TURNO', 'SEATING'), value: booking.shiftLabel },
                { label: t('COMENSALES', 'GUESTS'), value: `${booking.guests} ${t('Personas', 'Guests')}` },
                { label: t('EXPERIENCIA', 'EXPERIENCE'), value: booking.experienceLabel }
            ];

            details.forEach((item, index) => {
                const col = index % 2;
                const row = Math.floor(index / 2);
                const x = 64 + col * 260;
                const y = 265 + row * 72;

                ctx.fillStyle = '#9e9e9e';
                ctx.font = '11px "Segoe UI", sans-serif';
                ctx.fillText(item.label, x, y);

                ctx.fillStyle = '#f5f5f5';
                ctx.font = '18px Georgia, serif';
                ctx.fillText(item.value, x, y + 24);
            });

            ctx.setLineDash([6, 6]);
            ctx.strokeStyle = '#2a2a2a';
            ctx.beginPath();
            ctx.moveTo(620, 44);
            ctx.lineTo(620, canvas.height - 44);
            ctx.stroke();
            ctx.setLineDash([]);

            const qrX = 675;
            const qrY = 115;
            const qrSize = 150;
            const cells = 10;
            const cellSize = qrSize / cells;

            ctx.fillStyle = '#0f0f0f';
            ctx.fillRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);
            ctx.strokeStyle = '#d4af37';
            ctx.strokeRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);

            const seedStr = `${booking.id}${booking.name}${booking.date}`;
            for (let r = 0; r < cells; r++) {
                for (let c = 0; c < cells; c++) {
                    const isCorner = (r < 3 && c < 3) || (r < 3 && c > 6) || (r > 6 && c < 3);
                    const charCode = seedStr.charCodeAt((r * cells + c) % seedStr.length);
                    if (isCorner || (charCode + r * 7 + c * 13) % 2 === 0) {
                        ctx.fillStyle = '#d4af37';
                        ctx.fillRect(qrX + c * cellSize + 1, qrY + r * cellSize + 1, cellSize - 2, cellSize - 2);
                    }
                }
            }

            ctx.fillStyle = '#9e9e9e';
            ctx.font = '12px "Segoe UI", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(t('PASE DE INVITADO', 'GUEST PASS'), 750, 305);
            ctx.fillStyle = '#d4af37';
            ctx.font = '600 13px "Segoe UI", sans-serif';
            ctx.fillText('CALLE VELÁZQUEZ 42', 750, 330);
            ctx.fillStyle = '#9e9e9e';
            ctx.font = '11px "Segoe UI", sans-serif';
            ctx.fillText(t('Presentar en recepción', 'Present at reception'), 750, 355);
            ctx.textAlign = 'left';

            const link = document.createElement('a');
            link.download = `Pase-UMAMI-${booking.id}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        }
    };

    const injectStyles = () => {
        const style = document.createElement('style');
        style.textContent = `
            .lang-switcher {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                margin-left: 16px;
                padding-left: 16px;
                border-left: 1px solid var(--border-subtle);
            }
            .lang-btn {
                background: transparent;
                border: none;
                color: var(--text-muted);
                font-size: 0.8rem;
                letter-spacing: 1.5px;
                cursor: pointer;
                padding: 4px 6px;
                transition: color 0.3s ease;
            }
            .lang-btn:hover,
            .lang-btn.active {
                color: var(--gold);
                font-weight: 700;
            }
            .lang-sep {
                color: var(--border-subtle);
                font-size: 0.8rem;
            }
            .menu-controls {
                margin-bottom: 48px;
                display: flex;
                flex-direction: column;
                gap: 20px;
            }
            .search-input {
                width: 100%;
                padding: 14px 20px;
                background-color: var(--bg-card);
                border: 1px solid var(--border-subtle);
                color: var(--text-main);
                font-size: 1rem;
                outline: none;
                transition: border-color 0.3s ease;
            }
            .search-input:focus {
                border-color: var(--gold);
            }
            .filter-bar {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
            }
            .filter-btn {
                padding: 8px 18px;
                background-color: var(--bg-card);
                border: 1px solid var(--border-subtle);
                color: var(--text-muted);
                font-size: 0.8rem;
                text-transform: uppercase;
                letter-spacing: 1.5px;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            .filter-btn:hover,
            .filter-btn.active {
                border-color: var(--gold);
                color: var(--bg-dark);
                background-color: var(--gold);
                font-weight: 600;
            }
            .dish-row {
                cursor: pointer;
                padding: 12px;
                margin: -12px;
                border-radius: 4px;
                transition: background-color 0.25s ease;
            }
            .dish-row:hover {
                background-color: rgba(212, 175, 55, 0.06);
            }
            .dish-row.selected-item {
                background-color: rgba(212, 175, 55, 0.12);
                border-left: 2px solid var(--gold);
            }
            .selection-bar {
                position: fixed;
                bottom: 24px;
                right: 24px;
                background-color: var(--bg-card);
                border: 1px solid var(--gold);
                padding: 18px 24px;
                z-index: 99;
                display: flex;
                align-items: center;
                gap: 20px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7);
                transition: transform 0.3s ease, opacity 0.3s ease;
            }
            .selection-bar.hidden {
                transform: translateY(120%);
                opacity: 0;
                pointer-events: none;
            }
            .selection-info {
                font-size: 0.9rem;
            }
            .selection-total {
                font-family: Georgia, serif;
                font-size: 1.25rem;
                color: var(--gold);
                display: block;
            }
            .clear-btn {
                background: transparent;
                border: 1px solid var(--border-subtle);
                color: var(--text-muted);
                padding: 6px 12px;
                font-size: 0.75rem;
                text-transform: uppercase;
                letter-spacing: 1px;
                cursor: pointer;
            }
            .clear-btn:hover {
                border-color: var(--gold);
                color: var(--gold);
            }
            .availability-badge {
                padding: 14px 16px;
                margin-bottom: 24px;
                background-color: var(--bg-dark);
                border: 1px solid var(--border-subtle);
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-size: 0.9rem;
            }
            .availability-status {
                font-weight: 600;
                letter-spacing: 0.5px;
            }
            .status-high {
                color: #7cc47f;
            }
            .status-low {
                color: var(--gold);
            }
            .status-full {
                color: #e06c75;
            }
            .alert-msg {
                padding: 12px 16px;
                margin-bottom: 20px;
                font-size: 0.9rem;
                border-left: 3px solid var(--gold);
                background-color: rgba(212, 175, 55, 0.1);
                color: var(--text-main);
            }
            .alert-msg.error {
                border-left-color: #d9534f;
                background-color: rgba(217, 83, 79, 0.12);
                color: #f2b8b5;
            }
            .confirmation-card {
                text-align: center;
                padding: 12px 0;
            }
            .confirmation-card h3 {
                font-family: Georgia, serif;
                font-size: 1.8rem;
                color: var(--gold);
                font-weight: 400;
                margin-bottom: 16px;
            }
            .confirmation-details {
                background-color: var(--bg-dark);
                border: 1px solid var(--border-subtle);
                padding: 20px;
                margin: 24px 0;
                text-align: left;
                font-size: 0.95rem;
                color: var(--text-muted);
            }
            .confirmation-details p {
                margin-bottom: 8px;
            }
            .confirmation-actions {
                display: flex;
                flex-direction: column;
                gap: 12px;
            }
            .saved-bookings-panel {
                margin-top: 48px;
                padding-top: 32px;
                border-top: 1px solid var(--border-subtle);
            }
            .saved-booking-item {
                background-color: var(--bg-card);
                border: 1px solid var(--border-subtle);
                padding: 16px 20px;
                margin-top: 16px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 16px;
            }
            .saved-booking-meta {
                font-size: 0.9rem;
                color: var(--text-muted);
            }
            .saved-booking-meta strong {
                color: var(--text-main);
                display: block;
                font-family: Georgia, serif;
                font-weight: 400;
                font-size: 1.05rem;
                margin-bottom: 4px;
            }
            .saved-booking-actions {
                display: flex;
                gap: 8px;
            }
            .pass-mini-btn {
                background: transparent;
                border: 1px solid var(--gold);
                color: var(--gold);
                padding: 8px 12px;
                font-size: 0.75rem;
                text-transform: uppercase;
                letter-spacing: 1px;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            .pass-mini-btn:hover {
                background-color: var(--gold);
                color: var(--bg-dark);
            }
            .cancel-booking-btn {
                background: transparent;
                border: 1px solid #5c2b29;
                color: #e06c75;
                padding: 8px 14px;
                font-size: 0.75rem;
                text-transform: uppercase;
                letter-spacing: 1px;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            .cancel-booking-btn:hover {
                background-color: #5c2b29;
                color: #ffffff;
            }
            .admin-section {
                padding: 80px 0 120px;
            }
            .admin-login-box {
                max-width: 420px;
                margin: 0 auto;
                background-color: var(--bg-card);
                border: 1px solid var(--border-subtle);
                padding: 40px;
                text-align: center;
            }
            .admin-header-bar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 16px;
                margin-bottom: 32px;
            }
            .admin-kpi-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 24px;
                margin-bottom: 40px;
            }
            .admin-kpi-card {
                background-color: var(--bg-card);
                border: 1px solid var(--border-subtle);
                padding: 28px;
            }
            .admin-kpi-value {
                font-family: Georgia, serif;
                font-size: 2.4rem;
                color: var(--gold);
                margin: 8px 0;
            }
            .admin-toolbar {
                background-color: var(--bg-card);
                border: 1px solid var(--border-subtle);
                padding: 20px;
                margin-bottom: 24px;
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 16px;
            }
            .admin-table-wrapper {
                overflow-x: auto;
                border: 1px solid var(--border-subtle);
                background-color: var(--bg-card);
            }
            .admin-table {
                width: 100%;
                border-collapse: collapse;
                text-align: left;
                font-size: 0.92rem;
            }
            .admin-table th {
                padding: 16px;
                border-bottom: 1px solid var(--border-subtle);
                color: var(--gold);
                text-transform: uppercase;
                font-size: 0.78rem;
                letter-spacing: 1.5px;
                font-weight: 600;
            }
            .admin-table td {
                padding: 16px;
                border-bottom: 1px solid var(--border-subtle);
                color: var(--text-main);
                vertical-align: middle;
            }
            .status-select {
                background-color: var(--bg-dark);
                color: var(--text-main);
                border: 1px solid var(--border-subtle);
                padding: 8px 12px;
                font-size: 0.85rem;
                outline: none;
            }
            .status-select:focus {
                border-color: var(--gold);
            }
            .fade-element {
                opacity: 0;
                transform: translateY(20px);
                transition: opacity 0.6s ease, transform 0.6s ease;
            }
            .fade-element.visible {
                opacity: 1;
                transform: translateY(0);
            }
            .mobile-toggle {
                display: none;
                background: transparent;
                border: 1px solid var(--border-subtle);
                color: var(--gold);
                font-size: 1.2rem;
                padding: 6px 12px;
                cursor: pointer;
            }
            @media (max-width: 900px) {
                .admin-kpi-grid,
                .admin-toolbar {
                    grid-template-columns: 1fr;
                }
            }
            @media (max-width: 768px) {
                .navbar {
                    flex-direction: row;
                    flex-wrap: wrap;
                }
                .mobile-toggle {
                    display: block;
                }
                .nav-links {
                    display: none;
                    width: 100%;
                    flex-direction: column;
                    text-align: center;
                    padding-top: 16px;
                    border-top: 1px solid var(--border-subtle);
                    margin-top: 12px;
                }
                .nav-links.open {
                    display: flex;
                }
                .lang-switcher {
                    margin-left: 0;
                    padding-left: 0;
                    border-left: none;
                    justify-content: center;
                    padding-top: 8px;
                }
                .selection-bar {
                    left: 16px;
                    right: 16px;
                    bottom: 16px;
                    justify-content: space-between;
                }
                .saved-booking-item {
                    flex-direction: column;
                    align-items: flex-start;
                }
            }
        `;
        document.head.appendChild(style);
    };

    const initLanguageSwitcher = () => {
        const navLinks = document.querySelector('.nav-links');
        if (!navLinks) return;

        const currentLang = getCurrentLang();
        const switcher = document.createElement('div');
        switcher.className = 'lang-switcher';
        switcher.setAttribute('aria-label', 'Selector de idioma');

        const esBtn = document.createElement('button');
        esBtn.type = 'button';
        esBtn.className = `lang-btn ${currentLang === 'es' ? 'active' : ''}`;
        esBtn.textContent = 'ES';

        const sep = document.createElement('span');
        sep.className = 'lang-sep';
        sep.textContent = '|';

        const enBtn = document.createElement('button');
        enBtn.type = 'button';
        enBtn.className = `lang-btn ${currentLang === 'en' ? 'active' : ''}`;
        enBtn.textContent = 'EN';

        switcher.appendChild(esBtn);
        switcher.appendChild(sep);
        switcher.appendChild(enBtn);
        navLinks.appendChild(switcher);

        const setLang = (lang) => {
            if (getCurrentLang() === lang) return;
            localStorage.setItem(LANG_KEY, lang);
            window.location.reload();
        };

        esBtn.addEventListener('click', () => setLang('es'));
        enBtn.addEventListener('click', () => setLang('en'));

        applyPageTranslations(currentLang);
    };

    const initMobileMenu = () => {
        const navbar = document.querySelector('.navbar');
        const navLinks = document.querySelector('.nav-links');
        if (!navbar || !navLinks) return;

        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'mobile-toggle';
        toggleBtn.setAttribute('aria-label', t('Abrir menú', 'Open menu'));
        toggleBtn.textContent = '☰';

        navbar.insertBefore(toggleBtn, navLinks);

        toggleBtn.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            toggleBtn.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
        });
    };

    const initScrollAnimations = () => {
        const targets = document.querySelectorAll('.highlight-card, .dish-row, .about-card, .reservation-box-card');
        if (!targets.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        targets.forEach(el => {
            el.classList.add('fade-element');
            observer.observe(el);
        });
    };

    const initMenuFeatures = () => {
        const menuSection = document.querySelector('.menu-section .container');
        const categories = document.querySelectorAll('.menu-category');
        if (!menuSection || !categories.length) return;

        const controls = document.createElement('div');
        controls.className = 'menu-controls';

        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.className = 'search-input';
        searchInput.placeholder = t(
            'Buscar plato, ingrediente, vino o cóctel (ej. trufa, wagyu, sake)...',
            'Search dish, ingredient, wine or cocktail (e.g. truffle, wagyu, sake)...'
        );

        const filterBar = document.createElement('div');
        filterBar.className = 'filter-bar';

        const allBtn = document.createElement('button');
        allBtn.className = 'filter-btn active';
        allBtn.textContent = t('Todos', 'All');
        allBtn.dataset.filter = 'all';
        filterBar.appendChild(allBtn);

        categories.forEach((cat, index) => {
            const titleEl = cat.querySelector('.category-title');
            if (!titleEl) return;
            const catId = `cat-${index}`;
            cat.dataset.category = catId;

            const btn = document.createElement('button');
            btn.className = 'filter-btn';
            btn.textContent = titleEl.textContent.split(':')[0].split(' y ')[0].split(' & ')[0];
            btn.dataset.filter = catId;
            filterBar.appendChild(btn);
        });

        controls.appendChild(searchInput);
        controls.appendChild(filterBar);
        menuSection.insertBefore(controls, menuSection.firstChild);

        let activeFilter = 'all';

        const applyFilters = () => {
            const term = searchInput.value.toLowerCase().trim();

            categories.forEach(cat => {
                const matchesCategory = activeFilter === 'all' || cat.dataset.category === activeFilter;
                const rows = cat.querySelectorAll('.dish-row');
                let visibleRows = 0;

                rows.forEach(row => {
                    const name = row.querySelector('.dish-name')?.textContent.toLowerCase() || '';
                    const desc = row.querySelector('.dish-desc')?.textContent.toLowerCase() || '';
                    const matchesSearch = name.includes(term) || desc.includes(term);

                    if (matchesCategory && matchesSearch) {
                        row.style.display = 'flex';
                        visibleRows++;
                    } else {
                        row.style.display = 'none';
                    }
                });

                cat.style.display = visibleRows > 0 ? 'block' : 'none';
            });
        };

        filterBar.addEventListener('click', (e) => {
            if (!e.target.classList.contains('filter-btn')) return;
            filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            activeFilter = e.target.dataset.filter;
            applyFilters();
        });

        searchInput.addEventListener('input', applyFilters);

        const selectionBar = document.createElement('div');
        selectionBar.className = 'selection-bar hidden';
        selectionBar.innerHTML = `
            <div class="selection-info">
                <span id="selection-count">0</span>
                <span class="selection-total" id="selection-total">0€</span>
            </div>
            <button type="button" class="clear-btn" id="clear-selection">${t('Limpiar', 'Clear')}</button>
        `;
        document.body.appendChild(selectionBar);

        const selectedItems = new Map();
        const countEl = document.getElementById('selection-count');
        const totalEl = document.getElementById('selection-total');
        const clearBtn = document.getElementById('clear-selection');

        const updateSelectionUI = () => {
            let total = 0;
            selectedItems.forEach(price => { total += price; });
            const count = selectedItems.size;

            if (count === 0) {
                selectionBar.classList.add('hidden');
            } else {
                selectionBar.classList.remove('hidden');
                countEl.textContent = t(
                    `${count} ${count === 1 ? 'selección' : 'selecciones'} (haz clic para quitar)`,
                    `${count} ${count === 1 ? 'item' : 'items'} selected (click to remove)`
                );
                totalEl.textContent = `${t('Estimado', 'Estimated')}: ${total}€`;
            }
        };

        document.querySelectorAll('.dish-row').forEach((row, idx) => {
            row.title = t('Haz clic para añadir o quitar de tu pre-cuenta', 'Click to add or remove from your estimate');
            row.addEventListener('click', () => {
                const priceText = row.querySelector('.dish-price')?.textContent || '0';
                const numericPrice = parseFloat(priceText.replace(/[^\d.]/g, '')) || 0;

                if (selectedItems.has(idx)) {
                    selectedItems.delete(idx);
                    row.classList.remove('selected-item');
                } else {
                    selectedItems.set(idx, numericPrice);
                    row.classList.add('selected-item');
                }
                updateSelectionUI();
            });
        });

        clearBtn.addEventListener('click', () => {
            selectedItems.clear();
            document.querySelectorAll('.dish-row.selected-item').forEach(r => r.classList.remove('selected-item'));
            updateSelectionUI();
        });
    };

    const initReservationSystem = () => {
        const form = document.querySelector('.reservation-form');
        const boxCard = document.querySelector('.reservation-box-card');
        const detailsColumn = document.querySelector('.reservation-details');
        if (!form || !boxCard) return;

        const inputs = form.querySelectorAll('.form-input');
        const nameInput = inputs[0];
        const emailInput = inputs[1];
        const dateInput = inputs[2];
        const shiftSelect = inputs[3];
        const guestsSelect = inputs[4];
        const expSelect = inputs[5];
        const notesInput = inputs[6];
        const submitBtn = form.querySelector('button[type="submit"]');

        const alertBox = document.createElement('div');
        alertBox.style.display = 'none';
        form.insertBefore(alertBox, form.firstChild);

        const availabilityBox = document.createElement('div');
        availabilityBox.className = 'availability-badge';
        availabilityBox.innerHTML = `
            <span style="color: var(--text-muted);">${t('Disponibilidad del turno:', 'Shift availability:')}</span>
            <span class="availability-status" id="avail-status-text">${t('Selecciona una fecha', 'Select a date')}</span>
        `;
        form.insertBefore(availabilityBox, submitBtn);

        const statusText = document.getElementById('avail-status-text');

        const showAlert = (msg, isError = false) => {
            alertBox.textContent = msg;
            alertBox.className = isError ? 'alert-msg error' : 'alert-msg';
            alertBox.style.display = 'block';
        };

        const updateAvailabilityUI = () => {
            const date = dateInput.value;
            const shift = shiftSelect.value;
            const exp = expSelect.value;
            const requestedGuests = Number(guestsSelect.value);

            if (!date) {
                statusText.textContent = t('Selecciona una fecha', 'Select a date');
                statusText.className = 'availability-status';
                submitBtn.disabled = false;
                return;
            }

            const available = ReservationDB.getAvailableSeats(date, shift, exp);
            const max = CAPACITY[exp] || 20;

            if (available === 0) {
                statusText.textContent = t(`Completo (0 / ${max} plazas)`, `Full (0 / ${max} seats)`);
                statusText.className = 'availability-status status-full';
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.5';
            } else if (available < requestedGuests) {
                statusText.textContent = t(`Solo ${available} plazas libres (insuficiente)`, `Only ${available} seats left (insufficient)`);
                statusText.className = 'availability-status status-full';
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.5';
            } else if (available <= 4) {
                statusText.textContent = t(`Últimas ${available} plazas de ${max}`, `Last ${available} of ${max} seats`);
                statusText.className = 'availability-status status-low';
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            } else {
                statusText.textContent = t(`${available} plazas disponibles de ${max}`, `${available} of ${max} seats available`);
                statusText.className = 'availability-status status-high';
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }
        };

        const renderSavedBookings = () => {
            if (!detailsColumn) return;
            let panel = document.getElementById('saved-bookings-panel');
            if (!panel) {
                panel = document.createElement('div');
                panel.id = 'saved-bookings-panel';
                panel.className = 'saved-bookings-panel';
                detailsColumn.appendChild(panel);
            }

            const bookings = ReservationDB.getAll().filter(b => b.status !== 'Cancelada');
            if (!bookings.length) {
                panel.innerHTML = `
                    <h3 class="info-heading">${t('Reservas Activas (0)', 'Active Bookings (0)')}</h3>
                    <p class="body-text">${t('No hay reservas activas en la base de datos local.', 'No active bookings in local storage.')}</p>
                `;
                return;
            }

            panel.innerHTML = `<h3 class="info-heading">${t('Reservas Activas', 'Active Bookings')} (${bookings.length})</h3>`;
            bookings.forEach(item => {
                const formattedDate = item.date.split('-').reverse().join('/');
                const card = document.createElement('div');
                card.className = 'saved-booking-item';
                card.innerHTML = `
                    <div class="saved-booking-meta">
                        <strong>${item.name} · ${item.guests} ${t('pers.', 'guests')} (${item.experienceLabel})</strong>
                        <span>${formattedDate} · ${item.shiftLabel} · ID: ${item.id}</span>
                    </div>
                    <div class="saved-booking-actions">
                        <button type="button" class="pass-mini-btn" data-pass-id="${item.id}">${t('Pase', 'Pass')}</button>
                        <button type="button" class="cancel-booking-btn" data-id="${item.id}">${t('Cancelar', 'Cancel')}</button>
                    </div>
                `;
                panel.appendChild(card);
            });

            panel.querySelectorAll('.pass-mini-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const target = ReservationDB.getAll().find(b => b.id === btn.dataset.passId);
                    if (target) PassGenerator.download(target);
                });
            });

            panel.querySelectorAll('.cancel-booking-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    ReservationDB.remove(btn.dataset.id);
                    renderSavedBookings();
                    updateAvailabilityUI();
                });
            });
        };

        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        if (tomorrow.getDay() === 1) tomorrow.setDate(tomorrow.getDate() + 1);
        const todayStr = new Date().toISOString().split('T')[0];

        dateInput.setAttribute('min', todayStr);
        dateInput.value = tomorrow.toISOString().split('T')[0];

        dateInput.addEventListener('change', () => {
            if (!dateInput.value) return;
            const chosenDate = new Date(dateInput.value + 'T00:00:00');
            if (chosenDate.getDay() === 1) {
                showAlert(t(
                    'Los lunes permanecemos cerrados por descanso del equipo. Por favor, selecciona otro día.',
                    'We are closed on Mondays for staff rest. Please select another day.'
                ), true);
                dateInput.value = '';
            } else {
                alertBox.style.display = 'none';
            }
            updateAvailabilityUI();
        });

        [shiftSelect, guestsSelect, expSelect].forEach(el => {
            el.addEventListener('change', updateAvailabilityUI);
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const date = dateInput.value;
            const shift = shiftSelect.value;
            const shiftLabel = shiftSelect.options[shiftSelect.selectedIndex].text;
            const guests = Number(guestsSelect.value);
            const experience = expSelect.value;
            const experienceLabel = expSelect.options[expSelect.selectedIndex].text;
            const notes = notesInput.value.trim() || t('Ninguna', 'None');

            if (!name || !email || !date) {
                showAlert(t('Por favor, completa todos los campos obligatorios.', 'Please fill in all required fields.'), true);
                return;
            }

            const available = ReservationDB.getAvailableSeats(date, shift, experience);
            if (guests > available) {
                showAlert(t(
                    `No hay suficiente disponibilidad. Solo quedan ${available} plazas para ese turno.`,
                    `Not enough availability. Only ${available} seats remain for this shift.`
                ), true);
                updateAvailabilityUI();
                return;
            }

            const booking = {
                id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
                name,
                email,
                date,
                shift,
                shiftLabel,
                guests,
                experience,
                experienceLabel,
                notes,
                status: 'Confirmada'
            };

            ReservationDB.add(booking);
            renderSavedBookings();

            const formattedDate = date.split('-').reverse().join('/');

            boxCard.innerHTML = `
                <div class="confirmation-card">
                    <span class="gold-subtitle">${t('CÓDIGO', 'CODE')}: ${booking.id}</span>
                    <h3>${t('Reserva Confirmada', 'Reservation Confirmed')}</h3>
                    <p class="body-text">${t(
                        'Tu mesa ha quedado registrada en nuestro sistema y las plazas han sido descontadas del aforo disponible.',
                        'Your table has been registered in our system and your seats have been reserved.'
                    )}</p>
                    <div class="confirmation-details">
                        <p><strong>${t('Titular', 'Guest')}:</strong> ${name}</p>
                        <p><strong>${t('Contacto', 'Contact')}:</strong> ${email}</p>
                        <p><strong>${t('Fecha', 'Date')}:</strong> ${formattedDate}</p>
                        <p><strong>${t('Turno', 'Seating')}:</strong> ${shiftLabel}</p>
                        <p><strong>${t('Comensales', 'Party size')}:</strong> ${guests}</p>
                        <p><strong>${t('Ubicación', 'Area')}:</strong> ${experienceLabel}</p>
                    </div>
                    <div class="confirmation-actions">
                        <button type="button" class="btn-gold full-width" id="download-pass-btn">${t('Descargar Pase de Reserva', 'Download Reservation Pass')}</button>
                        <button type="button" class="btn-outline full-width" id="new-booking-btn">${t('Realizar otra reserva', 'Make another booking')}</button>
                    </div>
                </div>
            `;

            document.getElementById('download-pass-btn')?.addEventListener('click', () => {
                PassGenerator.download(booking);
            });

            document.getElementById('new-booking-btn')?.addEventListener('click', () => {
                window.location.reload();
            });
        });

        renderSavedBookings();
        updateAvailabilityUI();
    };

    const initAdminPanel = () => {
        const root = document.getElementById('admin-root');
        if (!root) return;

        const renderLogin = (errorMsg = '') => {
            root.innerHTML = `
                <div class="admin-login-box">
                    <span class="gold-subtitle">${t('ACCESO RESTRINGIDO', 'RESTRICTED ACCESS')}</span>
                    <h2 class="section-title" style="font-size: 1.8rem;">${t('Control de Sala', 'Floor Control')}</h2>
                    <p class="body-text">${t('Introduce el PIN de personal para gestionar el servicio (PIN demo: 1234).', 'Enter staff PIN to manage service (demo PIN: 1234).')}</p>
                    ${errorMsg ? `<div class="alert-msg error">${errorMsg}</div>` : ''}
                    <form id="admin-login-form">
                        <div class="form-group">
                            <input type="password" id="admin-pin-input" class="form-input" placeholder="••••" maxlength="4" style="text-align: center; letter-spacing: 8px; font-size: 1.4rem;" required>
                        </div>
                        <button type="submit" class="btn-gold full-width">${t('Acceder al Panel', 'Access Dashboard')}</button>
                    </form>
                </div>
            `;

            document.getElementById('admin-login-form').addEventListener('submit', (e) => {
                e.preventDefault();
                const pin = document.getElementById('admin-pin-input').value.trim();
                if (pin === ADMIN_PIN) {
                    sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
                    renderDashboard();
                } else {
                    renderLogin(t('PIN incorrecto. Inténtalo de nuevo.', 'Incorrect PIN. Please try again.'));
                }
            });
        };

        const renderDashboard = () => {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            if (tomorrow.getDay() === 1) tomorrow.setDate(tomorrow.getDate() + 1);
            const defaultDate = tomorrow.toISOString().split('T')[0];

            root.innerHTML = `
                <div class="admin-header-bar">
                    <div>
                        <span class="gold-subtitle">${t('SERVICIO ACTIVO', 'ACTIVE SERVICE')}</span>
                        <h2 class="section-title" style="margin-bottom: 0;">${t('Libro de Reservas', 'Reservation Ledger')}</h2>
                    </div>
                    <button type="button" class="btn-outline" id="admin-logout-btn">${t('Cerrar Sesión', 'Log Out')}</button>
                </div>

                <div class="admin-kpi-grid" id="admin-kpis"></div>

                <div class="admin-toolbar">
                    <div>
                        <label class="form-label">${t('Filtrar por Fecha', 'Filter by Date')}</label>
                        <input type="date" id="filter-admin-date" class="form-input" value="${defaultDate}">
                    </div>
                    <div>
                        <label class="form-label">${t('Turno', 'Seating')}</label>
                        <select id="filter-admin-shift" class="form-input">
                            <option value="all">${t('Todos los turnos', 'All shifts')}</option>
                            <option value="comida">${t('Almuerzo (14:00)', 'Lunch (14:00)')}</option>
                            <option value="cena">${t('Cena (21:00)', 'Dinner (21:00)')}</option>
                        </select>
                    </div>
                    <div>
                        <label class="form-label">${t('Estado', 'Status')}</label>
                        <select id="filter-admin-status" class="form-input">
                            <option value="all">${t('Todos los estados', 'All statuses')}</option>
                            <option value="Confirmada">${t('Confirmada', 'Confirmed')}</option>
                            <option value="En mesa">${t('En mesa', 'Seated')}</option>
                            <option value="Completada">${t('Completada', 'Completed')}</option>
                            <option value="Cancelada">${t('Cancelada', 'Cancelled')}</option>
                        </select>
                    </div>
                </div>

                <div class="admin-table-wrapper">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>${t('Cliente', 'Guest')}</th>
                                <th>${t('Fecha y Turno', 'Date & Shift')}</th>
                                <th>${t('Zona', 'Area')}</th>
                                <th>Pax</th>
                                <th>${t('Notas', 'Notes')}</th>
                                <th>${t('Estado', 'Status')}</th>
                                <th>${t('Acción', 'Action')}</th>
                            </tr>
                        </thead>
                        <tbody id="admin-table-body"></tbody>
                    </table>
                </div>
            `;

            const dateFilter = document.getElementById('filter-admin-date');
            const shiftFilter = document.getElementById('filter-admin-shift');
            const statusFilter = document.getElementById('filter-admin-status');
            const tbody = document.getElementById('admin-table-body');
            const kpiContainer = document.getElementById('admin-kpis');

            const refreshView = () => {
                const selectedDate = dateFilter.value;
                const selectedShift = shiftFilter.value;
                const selectedStatus = statusFilter.value;
                const allBookings = ReservationDB.getAll();

                const dateBookings = selectedDate
                    ? allBookings.filter(b => b.date === selectedDate && b.status !== 'Cancelada')
                    : allBookings.filter(b => b.status !== 'Cancelada');

                const totalPax = dateBookings.reduce((sum, b) => sum + Number(b.guests), 0);
                const salonPax = dateBookings
                    .filter(b => b.experience === 'salon')
                    .reduce((sum, b) => sum + Number(b.guests), 0);
                const omakasePax = dateBookings
                    .filter(b => b.experience === 'omakase')
                    .reduce((sum, b) => sum + Number(b.guests), 0);

                kpiContainer.innerHTML = `
                    <div class="admin-kpi-card">
                        <span class="form-label">${t('Comensales Previstos', 'Expected Guests')}</span>
                        <div class="admin-kpi-value">${totalPax}</div>
                        <span class="body-text" style="font-size: 0.85rem;">${selectedDate ? selectedDate.split('-').reverse().join('/') : t('Todas las fechas', 'All dates')}</span>
                    </div>
                    <div class="admin-kpi-card">
                        <span class="form-label">${t('Ocupación Salón', 'Dining Room Occupancy')}</span>
                        <div class="admin-kpi-value">${salonPax} / ${CAPACITY.salon}</div>
                        <span class="body-text" style="font-size: 0.85rem;">${t('Plazas por turno', 'Seats per shift')}</span>
                    </div>
                    <div class="admin-kpi-card">
                        <span class="form-label">${t('Barra Omakase', 'Omakase Counter')}</span>
                        <div class="admin-kpi-value">${omakasePax} / ${CAPACITY.omakase}</div>
                        <span class="body-text" style="font-size: 0.85rem;">${t('Asientos exclusivos', 'Exclusive seats')}</span>
                    </div>
                `;

                const filtered = allBookings.filter(item => {
                    const matchDate = !selectedDate || item.date === selectedDate;
                    const matchShift = selectedShift === 'all' || item.shift === selectedShift;
                    const matchStatus = selectedStatus === 'all' || (item.status || 'Confirmada') === selectedStatus;
                    return matchDate && matchShift && matchStatus;
                });

                if (!filtered.length) {
                    tbody.innerHTML = `
                        <tr>
                            <td colspan="8" style="text-align: center; color: var(--text-muted); padding: 32px;">
                                ${t('No hay reservas registradas con los filtros actuales.', 'No bookings found for current filters.')}
                            </td>
                        </tr>
                    `;
                    return;
                }

                tbody.innerHTML = '';
                filtered.forEach(item => {
                    const currentStatus = item.status || 'Confirmada';
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td style="color: var(--gold); font-weight: 600;">${item.id}</td>
                        <td>
                            <strong>${item.name}</strong><br>
                            <span style="font-size: 0.8rem; color: var(--text-muted);">${item.email}</span>
                        </td>
                        <td>${item.date.split('-').reverse().join('/')}<br><span style="font-size: 0.85rem; color: var(--text-muted);">${item.shiftLabel}</span></td>
                        <td>${item.experienceLabel}</td>
                        <td><strong>${item.guests}</strong></td>
                        <td style="color: var(--text-muted); font-size: 0.85rem;">${item.notes}</td>
                        <td>
                            <select class="status-select" data-id="${item.id}">
                                <option value="Confirmada" ${currentStatus === 'Confirmada' ? 'selected' : ''}>${t('Confirmada', 'Confirmed')}</option>
                                <option value="En mesa" ${currentStatus === 'En mesa' ? 'selected' : ''}>${t('En mesa', 'Seated')}</option>
                                <option value="Completada" ${currentStatus === 'Completada' ? 'selected' : ''}>${t('Completada', 'Completed')}</option>
                                <option value="Cancelada" ${currentStatus === 'Cancelada' ? 'selected' : ''}>${t('Cancelada', 'Cancelled')}</option>
                            </select>
                        </td>
                        <td>
                            <button type="button" class="cancel-booking-btn" data-delete-id="${item.id}">${t('Eliminar', 'Delete')}</button>
                        </td>
                    `;
                    tbody.appendChild(tr);
                });

                tbody.querySelectorAll('.status-select').forEach(select => {
                    select.addEventListener('change', (e) => {
                        ReservationDB.updateStatus(e.target.dataset.id, e.target.value);
                        refreshView();
                    });
                });

                tbody.querySelectorAll('[data-delete-id]').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        ReservationDB.remove(e.target.dataset.deleteId);
                        refreshView();
                    });
                });
            };

            [dateFilter, shiftFilter, statusFilter].forEach(el => {
                el.addEventListener('change', refreshView);
            });

            document.getElementById('admin-logout-btn').addEventListener('click', () => {
                sessionStorage.removeItem(ADMIN_AUTH_KEY);
                renderLogin();
            });

            refreshView();
        };

        if (sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true') {
            renderDashboard();
        } else {
            renderLogin();
        }
    };

    injectStyles();
    initLanguageSwitcher();
    initMobileMenu();
    initScrollAnimations();
    initMenuFeatures();
    initReservationSystem();
    initAdminPanel();
});