document.addEventListener('DOMContentLoaded', () => {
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
                padding: 24px 0;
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

    const initReservationForm = () => {
        const form = document.querySelector('.reservation-form');
        const boxCard = document.querySelector('.reservation-box-card');
        if (!form || !boxCard) return;

        const dateInput = form.querySelector('input[type="date"]');
        const alertBox = document.createElement('div');
        alertBox.style.display = 'none';
        form.insertBefore(alertBox, form.firstChild);

        const showAlert = (msg, isError = false) => {
            alertBox.textContent = msg;
            alertBox.className = isError ? 'alert-msg error' : 'alert-msg';
            alertBox.style.display = 'block';
        };

        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);

            dateInput.addEventListener('change', () => {
                if (!dateInput.value) return;
                const chosenDate = new Date(dateInput.value + 'T00:00:00');
                if (chosenDate.getDay() === 1) {
                    showAlert('Los lunes permanecemos cerrados por descanso del equipo. Por favor, selecciona otro día.', true);
                    dateInput.value = '';
                } else {
                    alertBox.style.display = 'none';
                }
            });
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = form.querySelectorAll('.form-input');
            const name = inputs[0]?.value.trim();
            const email = inputs[1]?.value.trim();
            const date = inputs[2]?.value;
            const shift = inputs[3]?.options[inputs[3].selectedIndex]?.text;
            const guests = inputs[4]?.options[inputs[4].selectedIndex]?.text;
            const experience = inputs[5]?.options[inputs[5].selectedIndex]?.text;

            if (!name || !email || !date) {
                showAlert('Por favor, completa todos los campos obligatorios.', true);
                return;
            }

            const formattedDate = date.split('-').reverse().join('/');

            boxCard.innerHTML = `
                <div class="confirmation-card">
                    <span class="gold-subtitle">SOLICITUD REGISTRADA</span>
                    <h3>Te esperamos en UMAMI</h3>
                    <p class="body-text">Hemos recibido tu petición de reserva. Nuestro equipo de sala te enviará la confirmación definitiva a <strong>${email}</strong>.</p>
                    <div class="confirmation-details">
                        <p><strong>Titular:</strong> ${name}</p>
                        <p><strong>Fecha:</strong> ${formattedDate}</p>
                        <p><strong>Turno:</strong> ${shift}</p>
                        <p><strong>Comensales:</strong> ${guests}</p>
                        <p><strong>Ubicación:</strong> ${experience}</p>
                    </div>
                    <button type="button" class="btn-outline" id="new-booking-btn">Realizar otra reserva</button>
                </div>
            `;

            document.getElementById('new-booking-btn')?.addEventListener('click', () => {
                window.location.reload();
            });
        });
    };

    injectStyles();
    initMobileMenu();
    initScrollAnimations();
    initMenuFeatures();
    initReservationForm();
});