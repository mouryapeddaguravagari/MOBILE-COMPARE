// ─────────────────────────────────────────────
//  MOBIVERSE – Main Application Logic
// ─────────────────────────────────────────────

// ── STATE ──
const state = {
    phones: [...PHONES],
    filtered: [...PHONES],
    compareList: [],
    searchQuery: '',
    priceMin: 5000,
    priceMax: 150000,
    selectedBrands: [],
    selectedRam: [],
    selectedRom: [],
    selectedBattery: [],
    selectedDisplay: [],
    only5G: false,
    sortBy: 'default',
    viewMode: 'grid'
};

// ── FORMAT HELPERS ──
const fmt = {
    price: (n) => '₹' + n.toLocaleString('en-IN'),
    ram: (n) => n + ' GB',
    rom: (n) => n >= 1024 ? (n / 1024) + ' TB' : n + ' GB',
    battery: (n) => n.toLocaleString() + ' mAh',
    display: (n) => n + '"',
};

const stars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let s = '★'.repeat(full);
    if (half) s += '½';
    return s;
};

// ── DOM REFS ──
const els = {
    grid: document.getElementById('mobileGrid'),
    noResults: document.getElementById('noResults'),
    count: document.getElementById('resultCount'),
    activeFilters: document.getElementById('activeFilters'),
    priceMin: document.getElementById('priceMin'),
    priceMax: document.getElementById('priceMax'),
    priceRangeMin: document.getElementById('priceRangeMin'),
    priceRangeMax: document.getElementById('priceRangeMax'),
    resetBtn: document.getElementById('resetFilters'),
    sortSelect: document.getElementById('sortSelect'),
    filter5G: document.getElementById('filter5G'),
    globalSearch: document.getElementById('globalSearch'),
    compareBar: document.getElementById('compareBar'),
    compareBarPhones: document.getElementById('compareBarPhones'),
    compareBarBtn: document.getElementById('compareBarBtn'),
    compareBarClear: document.getElementById('compareBarClear'),
    compareTray: document.getElementById('compareTray'),
    compareTable: document.getElementById('compareTable'),
    compareTableWrapper: document.getElementById('compareTableWrapper'),
    modalOverlay: document.getElementById('modalOverlay'),
    modalContent: document.getElementById('modalContent'),
    modalClose: document.getElementById('modalClose'),
    gridViewBtn: document.getElementById('gridViewBtn'),
    listViewBtn: document.getElementById('listViewBtn'),
    navbar: document.getElementById('navbar'),
    filterSidebar: document.getElementById('filterSidebar'),
    mobileFilterBtn: document.getElementById('mobileFilterBtn'),
};

// ── RENDER CARDS ──
function renderCards() {
    const phones = applyFilters();
    state.filtered = phones;
    els.count.textContent = phones.length;

    if (phones.length === 0) {
        els.grid.innerHTML = '';
        els.noResults.classList.remove('hidden');
        return;
    }
    els.noResults.classList.add('hidden');

    els.grid.innerHTML = phones.map((p, i) => {
        const inCompare = state.compareList.includes(p.id);
        return `
      <article class="phone-card" style="animation-delay:${i * 0.04}s" onclick="openModal(${p.id})">
        ${p.is5G ? '<span class="card-badge-5g">5G</span>' : ''}
        ${p.isNew ? '<span class="card-badge-new">NEW</span>' : ''}
        <div class="card-image-area">
          <div class="card-phone-emoji">${p.emoji}</div>
          <div class="card-brand">${p.brand}</div>
          <div class="card-name">${p.name}</div>
        </div>
        <div class="card-specs-row">
          <span class="mini-spec">💾 ${fmt.ram(p.ram)}</span>
          <span class="mini-spec">📦 ${fmt.rom(p.rom)}</span>
          <span class="mini-spec">🔋 ${p.battery}mAh</span>
          <span class="mini-spec">🖥️ ${fmt.display(p.display)}</span>
        </div>
        <div class="card-body">
          <div class="card-price-row">
            <span class="card-price">${fmt.price(p.price)}</span>
            <span class="card-rating">
              <span class="stars">${stars(p.rating)}</span>
              <span class="rating-num">${p.rating}</span>
            </span>
          </div>
          <div class="card-actions">
            <button class="btn-details" onclick="event.stopPropagation(); openModal(${p.id})">View Details</button>
            <button class="btn-compare ${inCompare ? 'in-compare' : ''}" 
              onclick="event.stopPropagation(); toggleCompare(${p.id})"
              title="${inCompare ? 'Remove from compare' : 'Add to compare'}">
              ${inCompare ? '✓ Added' : '⚖ Compare'}
            </button>
          </div>
        </div>
      </article>
    `;
    }).join('');
}

// ── APPLY FILTERS ──
function applyFilters() {
    let phones = [...PHONES];

    // Search
    if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        phones = phones.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.processor.toLowerCase().includes(q) ||
            p.features.some(f => f.toLowerCase().includes(q))
        );
    }

    // Price
    phones = phones.filter(p => p.price >= state.priceMin && p.price <= state.priceMax);

    // Brand
    if (state.selectedBrands.length > 0) {
        phones = phones.filter(p => state.selectedBrands.includes(p.brand));
    }

    // RAM
    if (state.selectedRam.length > 0) {
        phones = phones.filter(p => state.selectedRam.includes(String(p.ram)));
    }

    // ROM
    if (state.selectedRom.length > 0) {
        phones = phones.filter(p => state.selectedRom.includes(String(p.rom)));
    }

    // Battery
    if (state.selectedBattery.length > 0) {
        const minBattery = Math.max(...state.selectedBattery.map(Number));
        phones = phones.filter(p => p.battery >= minBattery);
    }

    // Display
    if (state.selectedDisplay.length > 0) {
        phones = phones.filter(p => {
            if (state.selectedDisplay.includes('small') && p.display < 6.0) return true;
            if (state.selectedDisplay.includes('medium') && p.display >= 6.0 && p.display <= 6.5) return true;
            if (state.selectedDisplay.includes('large') && p.display > 6.5) return true;
            return false;
        });
    }

    // 5G
    if (state.only5G) {
        phones = phones.filter(p => p.is5G);
    }

    // Sort
    switch (state.sortBy) {
        case 'price-asc': phones.sort((a, b) => a.price - b.price); break;
        case 'price-desc': phones.sort((a, b) => b.price - a.price); break;
        case 'ram-desc': phones.sort((a, b) => b.ram - a.ram); break;
        case 'battery-desc': phones.sort((a, b) => b.battery - a.battery); break;
        case 'rating-desc': phones.sort((a, b) => b.rating - a.rating); break;
    }

    return phones;
}

// ── ACTIVE FILTER TAGS ──
function renderActiveFilters() {
    const tags = [];

    if (state.searchQuery) tags.push({ label: `🔍 "${state.searchQuery}"`, key: 'search' });
    if (state.priceMin > 5000 || state.priceMax < 150000) {
        tags.push({ label: `₹${(state.priceMin / 1000).toFixed(0)}K – ₹${(state.priceMax / 1000).toFixed(0)}K`, key: 'price' });
    }
    state.selectedBrands.forEach(b => tags.push({ label: b, key: 'brand', val: b }));
    state.selectedRam.forEach(r => tags.push({ label: `RAM: ${r}GB`, key: 'ram', val: r }));
    state.selectedRom.forEach(r => tags.push({ label: `ROM: ${r === '1024' ? '1TB' : r + 'GB'}`, key: 'rom', val: r }));
    state.selectedBattery.forEach(b => tags.push({ label: `${b}+ mAh`, key: 'battery', val: b }));
    state.selectedDisplay.forEach(d => tags.push({ label: `Display: ${d}`, key: 'display', val: d }));
    if (state.only5G) tags.push({ label: '5G Only', key: '5g' });

    els.activeFilters.innerHTML = tags.map(tag =>
        `<span class="active-tag" onclick="removeFilter('${tag.key}','${tag.val || ''}')">
      ${tag.label} <span class="close">✕</span>
    </span>`
    ).join('');
}

function removeFilter(key, val) {
    switch (key) {
        case 'search': state.searchQuery = ''; els.globalSearch.value = ''; break;
        case 'price': state.priceMin = 5000; state.priceMax = 150000; syncPriceSliders(); break;
        case 'brand':
            state.selectedBrands = state.selectedBrands.filter(b => b !== val);
            document.querySelectorAll('#brandFilter input').forEach(cb => {
                if (cb.value === val) cb.checked = false;
            });
            break;
        case 'ram':
            state.selectedRam = state.selectedRam.filter(r => r !== val);
            document.querySelectorAll('#ramFilter input').forEach(cb => {
                if (cb.value === val) cb.checked = false;
            });
            break;
        case 'rom':
            state.selectedRom = state.selectedRom.filter(r => r !== val);
            document.querySelectorAll('#romFilter input').forEach(cb => {
                if (cb.value === val) cb.checked = false;
            });
            break;
        case 'battery':
            state.selectedBattery = state.selectedBattery.filter(b => b !== val);
            document.querySelectorAll('#batteryFilter input').forEach(cb => {
                if (cb.value === val) cb.checked = false;
            });
            break;
        case 'display':
            state.selectedDisplay = state.selectedDisplay.filter(d => d !== val);
            document.querySelectorAll('#displayFilter input').forEach(cb => {
                if (cb.value === val) cb.checked = false;
            });
            break;
        case '5g': state.only5G = false; els.filter5G.checked = false; break;
    }
    update();
}

// ── EVENT LISTENERS ──

// Brand checkboxes
document.querySelectorAll('#brandFilter input').forEach(cb => {
    cb.addEventListener('change', () => {
        state.selectedBrands = [...document.querySelectorAll('#brandFilter input:checked')].map(i => i.value);
        update();
    });
});

// RAM checkboxes
document.querySelectorAll('#ramFilter input').forEach(cb => {
    cb.addEventListener('change', () => {
        state.selectedRam = [...document.querySelectorAll('#ramFilter input:checked')].map(i => i.value);
        update();
    });
});

// ROM checkboxes
document.querySelectorAll('#romFilter input').forEach(cb => {
    cb.addEventListener('change', () => {
        state.selectedRom = [...document.querySelectorAll('#romFilter input:checked')].map(i => i.value);
        update();
    });
});

// Battery checkboxes
document.querySelectorAll('#batteryFilter input').forEach(cb => {
    cb.addEventListener('change', () => {
        state.selectedBattery = [...document.querySelectorAll('#batteryFilter input:checked')].map(i => i.value);
        update();
    });
});

// Display checkboxes
document.querySelectorAll('#displayFilter input').forEach(cb => {
    cb.addEventListener('change', () => {
        state.selectedDisplay = [...document.querySelectorAll('#displayFilter input:checked')].map(i => i.value);
        update();
    });
});

// 5G toggle
els.filter5G.addEventListener('change', () => {
    state.only5G = els.filter5G.checked;
    update();
});

// Sort
els.sortSelect.addEventListener('change', () => {
    state.sortBy = els.sortSelect.value;
    update();
});

// Search
els.globalSearch.addEventListener('input', debounce(() => {
    state.searchQuery = els.globalSearch.value.trim();
    update();
}, 300));

// Price range sliders
function syncPriceSliders() {
    els.priceRangeMin.value = state.priceMin;
    els.priceRangeMax.value = state.priceMax;
    els.priceMin.textContent = fmt.price(state.priceMin);
    els.priceMax.textContent = fmt.price(state.priceMax);
}

els.priceRangeMin.addEventListener('input', () => {
    const minVal = parseInt(els.priceRangeMin.value);
    if (minVal >= state.priceMax - 5000) {
        els.priceRangeMin.value = state.priceMax - 5000;
        return;
    }
    state.priceMin = minVal;
    els.priceMin.textContent = fmt.price(state.priceMin);
    update();
});

els.priceRangeMax.addEventListener('input', () => {
    const maxVal = parseInt(els.priceRangeMax.value);
    if (maxVal <= state.priceMin + 5000) {
        els.priceRangeMax.value = state.priceMin + 5000;
        return;
    }
    state.priceMax = maxVal;
    els.priceMax.textContent = fmt.price(state.priceMax);
    update();
});

// Price presets
document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.priceMin = parseInt(btn.dataset.min);
        state.priceMax = parseInt(btn.dataset.max);
        syncPriceSliders();
        update();
    });
});

// Reset
els.resetBtn.addEventListener('click', resetAll);

function resetAll() {
    state.searchQuery = '';
    state.priceMin = 5000;
    state.priceMax = 150000;
    state.selectedBrands = [];
    state.selectedRam = [];
    state.selectedRom = [];
    state.selectedBattery = [];
    state.selectedDisplay = [];
    state.only5G = false;
    state.sortBy = 'default';
    els.globalSearch.value = '';
    els.filter5G.checked = false;
    els.sortSelect.value = 'default';
    document.querySelectorAll('.filter-sidebar input[type=checkbox]').forEach(cb => cb.checked = false);
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    syncPriceSliders();
    update();
}

// View toggle
els.gridViewBtn.addEventListener('click', () => {
    state.viewMode = 'grid';
    els.grid.classList.remove('list-view');
    els.gridViewBtn.classList.add('active');
    els.listViewBtn.classList.remove('active');
});
els.listViewBtn.addEventListener('click', () => {
    state.viewMode = 'list';
    els.grid.classList.add('list-view');
    els.listViewBtn.classList.add('active');
    els.gridViewBtn.classList.remove('active');
});

// Mobile filter toggle
els.mobileFilterBtn.addEventListener('click', () => {
    els.filterSidebar.classList.toggle('open');
});
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 900 && els.filterSidebar.classList.contains('open')) {
        if (!els.filterSidebar.contains(e.target) && !els.mobileFilterBtn.contains(e.target)) {
            els.filterSidebar.classList.remove('open');
        }
    }
});

// ── COMPARE ──
function toggleCompare(id) {
    if (state.compareList.includes(id)) {
        state.compareList = state.compareList.filter(i => i !== id);
    } else {
        if (state.compareList.length >= 3) {
            showToast('You can compare up to 3 phones!');
            return;
        }
        state.compareList.push(id);
    }
    renderCards();
    updateCompareTray();
    updateCompareBar();
}

function updateCompareBar() {
    const phones = state.compareList.map(id => PHONES.find(p => p.id === id)).filter(Boolean);
    if (phones.length === 0) {
        els.compareBar.classList.remove('visible');
        return;
    }
    els.compareBar.classList.add('visible');
    els.compareBarPhones.innerHTML = phones.map(p =>
        `<span class="compare-phone-chip">${p.brand} ${p.name}</span>`
    ).join('');
}

function updateCompareTray() {
    for (let i = 0; i < 3; i++) {
        const slot = document.getElementById(`compareSlot${i}`);
        const id = state.compareList[i];
        const phone = id ? PHONES.find(p => p.id === id) : null;
        if (phone) {
            slot.classList.add('filled');
            slot.innerHTML = `
        <div class="slot-content">
          <div style="font-size:2.5rem">${phone.emoji}</div>
          <div class="slot-brand">${phone.brand}</div>
          <div class="slot-name">${phone.name}</div>
          <div class="slot-price">${fmt.price(phone.price)}</div>
          <button class="slot-remove" onclick="toggleCompare(${phone.id})">Remove</button>
        </div>
      `;
        } else {
            slot.classList.remove('filled');
            slot.innerHTML = `<div class="slot-placeholder"><span class="slot-plus">+</span><span>Add Phone</span></div>`;
        }
    }
    renderCompareTable();
}

function renderCompareTable() {
    const phones = state.compareList.map(id => PHONES.find(p => p.id === id)).filter(Boolean);
    if (phones.length < 2) {
        els.compareTable.innerHTML = '';
        els.compareTableWrapper.style.display = 'none';
        return;
    }
    els.compareTableWrapper.style.display = 'block';

    const specs = [
        { label: '💰 Price', key: 'price', format: fmt.price, higherBetter: false },
        { label: '⚡ Processor', key: 'processor', format: v => v },
        { label: '💾 RAM', key: 'ram', format: fmt.ram, higherBetter: true },
        { label: '📦 Storage', key: 'rom', format: fmt.rom, higherBetter: true },
        { label: '🔋 Battery', key: 'battery', format: fmt.battery, higherBetter: true },
        { label: '🖥️ Display', key: 'display', format: fmt.display, higherBetter: true },
        { label: '📷 Camera', key: 'camera', format: v => v },
        { label: '⭐ Rating', key: 'rating', format: v => `${v}/5.0`, higherBetter: true },
        { label: '📶 5G', key: 'is5G', format: v => v ? '✅ Yes' : '❌ No' },
        { label: '💻 OS', key: 'os', format: v => v },
    ];

    els.compareTable.innerHTML = `
    <thead>
      <tr>
        <th>Specification</th>
        ${phones.map(p => `<th>${p.brand}<br>${p.name}</th>`).join('')}
      </tr>
    </thead>
    <tbody>
      ${specs.map(spec => {
        const vals = phones.map(p => p[spec.key]);
        const numVals = vals.map(Number);
        let winnerIdx = -1;
        if (spec.higherBetter !== undefined) {
            const best = spec.higherBetter ? Math.max(...numVals) : Math.min(...numVals);
            winnerIdx = numVals.indexOf(best);
        }
        return `
          <tr>
            <td>${spec.label}</td>
            ${vals.map((v, i) => `
              <td class="${i === winnerIdx ? 'winner-cell' : ''}">${spec.format(v)}</td>
            `).join('')}
          </tr>
        `;
    }).join('')}
    </tbody>
  `;
}

els.compareBarBtn.addEventListener('click', () => {
    document.getElementById('compare').scrollIntoView({ behavior: 'smooth' });
});
els.compareBarClear.addEventListener('click', () => {
    state.compareList = [];
    renderCards();
    updateCompareTray();
    updateCompareBar();
});

// ── MODAL ──
function openModal(id) {
    const p = PHONES.find(ph => ph.id === id);
    if (!p) return;

    const starFill = Math.round(p.rating);
    const starStr = '★'.repeat(starFill) + '☆'.repeat(5 - starFill);

    els.modalContent.innerHTML = `
    <div class="modal-hero">
      <div class="modal-phone-icon">${p.emoji}</div>
      <div class="modal-hero-info">
        <div class="modal-brand">${p.brand}</div>
        <div class="modal-name">${p.name}</div>
        <div class="modal-price">${fmt.price(p.price)}</div>
        <div class="modal-rating-row">
          <span class="star-filled">${starStr}</span>
          <span style="color:var(--text-muted);font-size:.85rem">${p.rating} / 5.0</span>
          ${p.is5G ? '<span class="card-badge-5g" style="position:static">5G</span>' : ''}
          ${p.isNew ? '<span class="card-badge-new" style="position:static">NEW</span>' : ''}
        </div>
      </div>
    </div>
    <div class="modal-specs">
      <div class="specs-grid">
        <div class="spec-item">
          <div class="spec-icon">⚡</div>
          <div class="spec-label">Processor</div>
          <div class="spec-value">${p.processor}</div>
        </div>
        <div class="spec-item">
          <div class="spec-icon">💾</div>
          <div class="spec-label">RAM</div>
          <div class="spec-value">${fmt.ram(p.ram)}</div>
        </div>
        <div class="spec-item">
          <div class="spec-icon">📦</div>
          <div class="spec-label">Storage</div>
          <div class="spec-value">${fmt.rom(p.rom)}</div>
        </div>
        <div class="spec-item">
          <div class="spec-icon">🔋</div>
          <div class="spec-label">Battery</div>
          <div class="spec-value">${fmt.battery(p.battery)}</div>
        </div>
        <div class="spec-item">
          <div class="spec-icon">🖥️</div>
          <div class="spec-label">Display</div>
          <div class="spec-value">${fmt.display(p.display)}</div>
        </div>
        <div class="spec-item">
          <div class="spec-icon">📷</div>
          <div class="spec-label">Camera</div>
          <div class="spec-value">${p.camera}</div>
        </div>
        <div class="spec-item">
          <div class="spec-icon">💻</div>
          <div class="spec-label">Operating System</div>
          <div class="spec-value">${p.os}</div>
        </div>
        <div class="spec-item">
          <div class="spec-icon">📶</div>
          <div class="spec-label">Connectivity</div>
          <div class="spec-value">${p.is5G ? '5G / 4G / Wi-Fi' : '4G / Wi-Fi'}</div>
        </div>
      </div>
    </div>
    <div class="modal-tags">
      ${p.features.map(f => `<span class="feature-tag">✓ ${f}</span>`).join('')}
    </div>
    <div class="modal-actions">
      <button class="btn-primary" style="flex:1" onclick="toggleCompare(${p.id}); closeModal()">
        ${state.compareList.includes(p.id) ? '✓ Added to Compare' : '⚖ Add to Compare'}
      </button>
      <button class="btn-secondary" onclick="closeModal()">Close</button>
    </div>
  `;

    els.modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    els.modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

els.modalClose.addEventListener('click', closeModal);
els.modalOverlay.addEventListener('click', (e) => {
    if (e.target === els.modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ── NAVBAR SCROLL ──
window.addEventListener('scroll', () => {
    els.navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ── ANIMATED COUNTERS ──
function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.dataset.target);
        let current = 0;
        const step = target / 60;
        const interval = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = Math.round(current);
            if (current >= target) clearInterval(interval);
        }, 16);
    });
}

// ── INTERSECTION OBSERVER ──
const heroObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        animateCounters();
        heroObserver.disconnect();
    }
}, { threshold: 0.3 });
heroObserver.observe(document.querySelector('.hero-stats'));

// ── TOAST ──
function showToast(msg) {
    const t = document.createElement('div');
    t.style.cssText = `
    position:fixed;bottom:5rem;left:50%;transform:translateX(-50%);
    background:var(--bg-card);border:1px solid var(--border);
    padding:.75rem 1.5rem;border-radius:var(--radius-full);
    font-size:.85rem;font-weight:600;color:var(--text-primary);
    z-index:9999;box-shadow:0 4px 24px rgba(0,0,0,0.5);
    animation:toast-in .3s ease;
  `;
    t.textContent = '⚠ ' + msg;
    document.body.appendChild(t);
    const style = document.createElement('style');
    style.textContent = `@keyframes toast-in{from{opacity:0;transform:translateX(-50%) translateY(20px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}`;
    document.head.appendChild(style);
    setTimeout(() => { t.remove(); style.remove(); }, 3000);
}

// ── DEBOUNCE ──
function debounce(fn, delay) {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

// ── UPDATE ──
function update() {
    renderCards();
    renderActiveFilters();
}

// ── INIT ──
syncPriceSliders();
renderCards();
updateCompareTray();
