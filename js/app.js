document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEY = 'umami_reservations_db_v1';
    const CAPACITY = {
        salon: 20,
        omakase: 8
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
                    isSeed: true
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
                    isSeed: true
                }
            ];
        },

        getOccupiedSeats(date, shift, experience) {
            return this.getAll()
                .filter(r => r.date === date && r.shift === shift && r.experience === experience)
                .reduce((sum, r) => sum + Number(r.guests), 0);
        },

        getAvailableSeats(date, shift, experience) {
            const max = CAPACITY[experience] || 20;
            const occupied = this.getOccupiedSeats(date, shift, experience);
            return Math.max(0, max - occupied);
        },

        add(booking) {
            const all = this.getAll();
            all.push(booking);
            this.saveAll(all);
        },

        remove(id) {
            const filtered = this.getAll().filter(r => r.id !== id);
            this.saveAll(filtered);
        }
    };

    const injectStyles = () => {
        const style = document.createElement('style');
        style.textContent = `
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

    const initMobileMenu = () => {
        const navbar = document.querySelector('.navbar');
        const navLinks = document.querySelector('.nav-links');
        if (!navbar || !navLinks) return;

        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'mobile-toggle';
        toggleBtn.setAttribute('aria-label', 'Abrir menú');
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
        searchInput.placeholder = 'Buscar plato, ingrediente, vino o cóctel (ej. trufa, wagyu, sake)...';

        const filterBar = document.createElement('div');
        filterBar.className = 'filter-bar';

        const allBtn = document.createElement('button');
        allBtn.className = 'filter-btn active';
        allBtn.textContent = 'Todos';
        allBtn.dataset.filter = 'all';
        filterBar.appendChild(allBtn);

        categories.forEach((cat, index) => {
            const titleEl = cat.querySelector('.category-title');
            if (!titleEl) return;
            const catId = `cat-${index}`;
            cat.dataset.category = catId;

            const btn = document.createElement('button');
            btn.className = 'filter-btn';
            btn.textContent = titleEl.textContent.split(':')[0].split(' y ')[0];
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
                <span id="selection-count">0 platos seleccionados</span>
                <span class="selection-total" id="selection-total">0€</span>
            </div>
            <button type="button" class="clear-btn" id="clear-selection">Limpiar</button>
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
                countEl.textContent = `${count} ${count === 1 ? 'selección' : 'selecciones'} (haz clic para quitar)`;
                totalEl.textContent = `Estimado: ${total}€`;
            }
        };

        document.querySelectorAll('.dish-row').forEach((row, idx) => {
            row.title = 'Haz clic para añadir o quitar de tu pre-cuenta';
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
            <span style="color: var(--text-muted);">Disponibilidad del turno:</span>
            <span class="availability-status" id="avail-status-text">Selecciona una fecha</span>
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
                statusText.textContent = 'Selecciona una fecha';
                statusText.className = 'availability-status';
                submitBtn.disabled = false;
                return;
            }

            const available = ReservationDB.getAvailableSeats(date, shift, exp);
            const max = CAPACITY[exp] || 20;

            if (available === 0) {
                statusText.textContent = `Completo (0 / ${max} plazas)`;
                statusText.className = 'availability-status status-full';
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.5';
            } else if (available < requestedGuests) {
                statusText.textContent = `Solo ${available} plazas libres (insuficiente)`;
                statusText.className = 'availability-status status-full';
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.5';
            } else if (available <= 4) {
                statusText.textContent = `Últimas ${available} plazas de ${max}`;
                statusText.className = 'availability-status status-low';
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            } else {
                statusText.textContent = `${available} plazas disponibles de ${max}`;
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

            const bookings = ReservationDB.getAll();
            if (!bookings.length) {
                panel.innerHTML = `
                    <h3 class="info-heading">Reservas Registradas (0)</h3>
                    <p class="body-text">No hay reservas activas en la base de datos local.</p>
                `;
                return;
            }

            panel.innerHTML = `<h3 class="info-heading">Reservas Registradas (${bookings.length})</h3>`;
            bookings.forEach(item => {
                const formattedDate = item.date.split('-').reverse().join('/');
                const card = document.createElement('div');
                card.className = 'saved-booking-item';
                card.innerHTML = `
                    <div class="saved-booking-meta">
                        <strong>${item.name} · ${item.guests} pers. (${item.experienceLabel})</strong>
                        <span>${formattedDate} · ${item.shiftLabel} · ID: ${item.id}</span>
                    </div>
                    <button type="button" class="cancel-booking-btn" data-id="${item.id}">Cancelar</button>
                `;
                panel.appendChild(card);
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
                showAlert('Los lunes permanecemos cerrados por descanso del equipo. Por favor, selecciona otro día.', true);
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
            const notes = notesInput.value.trim() || 'Ninguna';

            if (!name || !email || !date) {
                showAlert('Por favor, completa todos los campos obligatorios.', true);
                return;
            }

            const available = ReservationDB.getAvailableSeats(date, shift, experience);
            if (guests > available) {
                showAlert(`No hay suficiente disponibilidad. Solo quedan ${available} plazas para ese turno.`, true);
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
                notes
            };

            ReservationDB.add(booking);
            renderSavedBookings();

            const formattedDate = date.split('-').reverse().join('/');

            boxCard.innerHTML = `
                <div class="confirmation-card">
                    <span class="gold-subtitle">CÓDIGO: ${booking.id}</span>
                    <h3>Reserva Confirmada</h3>
                    <p class="body-text">Tu mesa ha quedado registrada en nuestro sistema y las plazas han sido descontadas del aforo disponible.</p>
                    <div class="confirmation-details">
                        <p><strong>Titular:</strong> ${name}</p>
                        <p><strong>Contacto:</strong> ${email}</p>
                        <p><strong>Fecha:</strong> ${formattedDate}</p>
                        <p><strong>Turno:</strong> ${shiftLabel}</p>
                        <p><strong>Comensales:</strong> ${guests} personas</p>
                        <p><strong>Ubicación:</strong> ${experienceLabel}</p>
                    </div>
                    <button type="button" class="btn-outline" id="new-booking-btn">Realizar otra reserva</button>
                </div>
            `;

            document.getElementById('new-booking-btn')?.addEventListener('click', () => {
                window.location.reload();
            });
        });

        renderSavedBookings();
        updateAvailabilityUI();
    };

    injectStyles();
    initMobileMenu();
    initScrollAnimations();
    initMenuFeatures();
    initReservationSystem();
});