// Table search filter
function filterTable() {
    const query = document.getElementById('tableSearch').value.toLowerCase();
    const rows = document.querySelectorAll('#participantsTable tbody tr');
    let visible = 0;
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        const show = text.includes(query);
        row.style.display = show ? '' : 'none';
        if (show) visible++;
    });
    const counter = document.getElementById('rowCount');
    if (counter) counter.textContent = visible;
}

function exportToXlsx() {
    if (typeof XLSX === 'undefined') return;

    // Detecta qué dataset está disponible
    const dataset = typeof participantesNavidad !== 'undefined' ? participantesNavidad
                  : typeof participantesNino    !== 'undefined' ? participantesNino
                  : null;
    if (!dataset) return;

    const isNavidad = typeof participantesNavidad !== 'undefined';
    const filename  = isNavidad ? 'Navidad_2026_Participantes.xlsx' : 'Dia_Nino_2026_Participantes.xlsx';

    const rows = dataset.map(p => {
        const ninos = p.ninos.map(n => {
            const edadStr = n.edad === 0 ? '< 1 año' : n.edad + (n.edad === 1 ? ' año' : ' años');
            return `${n.nombre} (${edadStr}, ${n.genero === 'm' ? 'niño' : 'niña'})`;
        }).join(' | ');

        const detalleCombinado = p.ninos.length > 0 ? ninos : (p.detalle || '—');

        const row = {
            'Mz.': p.mz,
            'Villa': p.villa,
            'Familia': p.familia,
            'Cuota': p.cuota === 'pagado' ? 'Pagado' : p.cuota === 'n/a' ? 'N/A' : 'Pendiente',
            'Recaudación ($)': p.recaudacion,
            'N.º Niños': p.ninos.length || '—',
            'Detalle': detalleCombinado
        };

        if (isNavidad) row['Donación'] = p.donacion || '—';

        return row;
    });

    const ws = XLSX.utils.json_to_sheet(rows);
    ws['!cols'] = [
        { wch: 8 }, { wch: 8 }, { wch: 26 }, { wch: 12 },
        { wch: 16 }, { wch: 10 }, { wch: 50 },
        ...(isNavidad ? [{ wch: 35 }] : [])
    ];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Participantes');
    XLSX.writeFile(wb, filename);
}

function initRowCount() {
    const rows = document.querySelectorAll('#participantsTable tbody tr');
    const counter = document.getElementById('rowCount');
    if (counter && rows.length) counter.textContent = rows.length;
}

function computeTotals() {
    // Usa el dataset disponible para mayor precisión
    const dataset = typeof participantesNavidad !== 'undefined' ? participantesNavidad
                  : typeof participantesNino    !== 'undefined' ? participantesNino
                  : null;

    let pendingCount = 0, pendingUSD = 0;
    let paidCount = 0, paidUSD = 0;
    let totalKids = 0, boys = 0, girls = 0;

    if (dataset) {
        dataset.forEach(p => {
            if (p.cuota === 'pagado') {
                paidCount++;
                paidUSD += p.recaudacion || 0;
            } else if (p.cuota === 'pendiente') {
                pendingCount++;
                pendingUSD += p.recaudacion || 0;
            }
            // cuota 'n/a' (solo donantes) no cuenta en ninguno

            p.ninos.forEach(n => {
                totalKids++;
                if (n.genero === 'm') boys++;
                else girls++;
            });
        });
    }

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('stat-pending-count', pendingCount);
    set('stat-pending-usd', '$' + pendingUSD.toFixed(2).replace(/\.00$/, ''));
    set('stat-paid-count', paidCount);
    set('stat-paid-usd', '$' + paidUSD.toFixed(2).replace(/\.00$/, ''));
    set('stat-total-kids', totalKids);
    set('stat-boys', boys);
    set('stat-girls', girls);
}

// Tabs functionality
document.addEventListener('DOMContentLoaded', () => {
    if (typeof renderParticipants === 'function') renderParticipants();
    initRowCount();
    computeTotals();
    // Tabs functionality — scoped per .tabs container
    document.querySelectorAll('.tabs').forEach(tabContainer => {
        const buttons = tabContainer.querySelectorAll('.tab-btn');
        const contents = tabContainer.querySelectorAll('.tab-content');

        buttons.forEach(button => {
            button.addEventListener('click', () => {
                const target = button.dataset.tab;

                buttons.forEach(btn => btn.classList.remove('active'));
                contents.forEach(content => content.classList.remove('active'));

                button.classList.add('active');
                document.getElementById(target).classList.add('active');
            });
        });
    });

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('show');
        });
    });

    // Smooth reveal on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.event-card, .profile-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
