// presentations.js - Enhanced Presentations functionality with filtering and sorting

// Presentations data
const presentationsData = [
    {
        type: "workshop",
        title: "Universality in many-body quantum magic",
        authors: "Masahiro Hoshino, Masaki Oshikawa, Ryota Matsuda, Yuto Ashida",
        venue: "Tensor Network States: Algorithms and Applications (TNSAA) workshop 2026",
        location: "RIKEN Center for Computational Science (R-CCS), Kobe, Japan",
        date: "2026-12-17",
        format: "oral",
        status: "completed",
        abstract: "Along with entanglement, which governs the efficiency of tensor-network simulations, nonstabilizerness (magic) and non-Gaussianity are crucial resources for achieving quantum computational advantage, quantifying how far a quantum state lies from classically simulable stabilizer and Gaussian states. The stabilizer Rényi entropy (SRE) has emerged as a computationally tractable measure of nonstabilizerness, and numerical studies have revealed its universal behavior in critical quantum spin chains. In this talk, I will first explain the origin of this universality using boundary conformal field theory: the SRE contains a universal constant term linked to the g-factor of the boundary condition imposed by Bell-state measurements. I will then introduce the magic Rényi entropy (MRE), which extends this framework to non-Gaussianity in bosonic and fermionic systems on an equal footing with spins. In fermionic systems, non-Gaussianity can either continuously shift the universal term or drive a boundary transition via bulk-induced boundary renormalization-group flows, as demonstrated for Tomonaga–Luttinger liquids. I will also present a universal upper bound and a phase transition in many-body fermionic non-Gaussianity. Finally, I will introduce an efficient sampling method for evaluating the MRE from matrix product states.",
        slides: "",
        video: "",
        poster: ""
    },
        {
        type: "domesticconference",
        title: "量子カオスと非ガウシアン性",
        authors: "星野真宏, 松田諒太, 蘆田祐人",
        venue: "日本物理学会第81回年次大会",
        location: "東京大学駒場キャンパス",
        date: "2026-9-17",
        format: "oral",
        status: "completed",
        abstract: "",
        slides: "slides/JPS2026A.pdf",
        video: "",
        poster: ""
    },
        {
        type: "domesticconference",
        title: "Efficient quantum simulation of random-coupling models by spectral amplification",
        authors: "Masahiro Hoshino, Nazlı Uğur Köylüoğlu, Marcin Kalinowski, Yuto Ashida, Mikhail D. Lukin",
        venue: "QLEAP量子AI・ムーンショット合同研究会",
        location: "大阪大学豊中キャンパス",
        date: "2026-9-11",
        format: "oral",
        status: "completed",
        abstract: "",
        slides: "slides/HKKAL2026_20min.pdf",
        video: "",
        poster: ""
    },
    {
        type: "domesticconference",
        title: "Efficient quantum simulation of random-coupling models by spectral amplification",
        authors: "Masahiro Hoshino, Nazlı Uğur Köylüoğlu, Marcin Kalinowski, Yuto Ashida, Mikhail D. Lukin",
        venue: "ムーンショット目標6 2026年度夏合宿",
        location: "東京",
        date: "2026-8-4",
        format: "poster",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: "slides/HKKAL2026_poster.pdf"
    },
    {
        type: "seminar",
        title: "Universal behaviors of quantum magic in many-body systems",
        authors: "Masahiro Hoshino, Ryota Matsuda, Masaki Oshikawa, Yuto Ashida",
        venue: "High energy physics theory group seminar",
        location: "YITP, Kyoto University, Japan",
        date: "2026-5-8",
        format: "oral",
        status: "completed",
        abstract: "Along with entanglement, the nonstabilizerness (or magic) of quantum systems has been recognized as a crucial resource for achieving quantum computational advantage. The stabilizer Rényi entropy (SRE) has recently been established as a computationally tractable measure of nonstabilizerness, with numerical studies revealing universal behavior of the SRE in critical quantum spin chains. In this work, we unveil the origin of this universality through boundary conformal field theory calculations of the SRE. Our analysis demonstrates that the SRE of the entire system contains a universal constant term linked to the g-factor of the boundary condition imposed by Bell-state measurements, while the mutual SRE exhibits universal logarithmic scaling with a coefficient determined by the scaling dimension of a boundary operator. These findings establish a field-theoretical framework for understanding the universal features of nonstabilizerness in quantum many-body systems. We will also discuss extension of our framework to resource theories of non-Gaussianity for bosonic and fermionic systems.",
        slides: "",
        video: "",
        poster: ""
    },
    {
        type: "seminar",
        title: "Quantum magic and Conformal Field Theory",
        authors: "Masahiro Hoshino, Masaki Oshikawa, Yuto Ashida",
        venue: "M A Rajabpour group seminar, Fluminense Federal University, Brazil",
        location: "Online",
        date: "2025-10-16",
        format: "oral",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: ""
    },
    {
        type: "domesticconference",
        title: "共形場理論による量子マジックの解析",
        authors: "星野真宏, 押川正毅, 蘆田祐人",
        venue: "日本物理学会第80回年次大会",
        location: "広島大学",
        date: "2025-9-19",
        format: "oral",
        status: "completed",
        abstract: "",
        slides: "slides/JPS2025A.pdf",
        video: "",
        poster: ""
    },
    {
        type: "workshop",
        title: "Stabilizer Rényi Entropy and Conformal Field Theory",
        authors: "Masahiro Hoshino, Masaki Oshikawa, Yuto Ashida",
        venue: "SQAI-NCTS Workshop on Quantum Technologies and Machine Learning",
        location: "National Taiwan University, Taipei, Taiwan",
        date: "2025-8-25",
        format: "oral",
        status: "completed",
        abstract: "Along with entanglement, the nonstabilizerness (or magic) of quantum systems has been recognized as a crucial resource for achieving quantum computational advantage. The stabilizer Rényi entropy (SRE) has recently been established as a computationally tractable measure of nonstabilizerness, with numerical studies revealing universal behavior of the SRE in critical quantum spin chains. In this work, we unveil the origin of this universality through boundary conformal field theory calculations of the SRE. Our analysis demonstrates that the SRE of the entire system contains a universal constant term linked to the g-factor of  the boundary condition imposed by Bell-state measurements, while the mutual SRE exhibits universal logarithmic scaling with a coefficient determined by the scaling dimension of a boundary operator. These findings establish a field-theoretical framework for understanding the universal features of nonstabilizerness in quantum many-body systems.",
        slides: "slides/HA2025_taiwan.pdf",
        video: "",
        poster: ""
    },
    {
        type: "domesticconference",
        title: "量子マジックと共形場理論",
        authors: "星野真宏, 押川正毅, 蘆田祐人",
        venue: "第70回物性若手夏の学校",
        location: "滋賀",
        date: "2025-7-30",
        format: "poster",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: "slides/HOA2025_poster.pdf"
    },
    {
        type: "workshop",
        title: "Stabilizer Rényi Entropy and Conformal Field Theory",
        authors: "Masahiro Hoshino, Masaki Oshikawa, Yuto Ashida",
        venue: "The 4th young researchers' workshop of the Extreme Universe Collaboration",
        location: "Aichi, Japan",
        date: "2025-7-1",
        format: "oral",
        status: "completed",
        abstract: "Along with entanglement, the nonstabilizerness (or magic) of quantum systems has been recognized as a crucial resource for achieving quantum computational advantage. The stabilizer Rényi entropy (SRE) has recently been established as a computationally tractable measure of nonstabilizerness, with numerical studies revealing universal behavior of the SRE in critical quantum spin chains. In this work, we unveil the origin of this universality through boundary conformal field theory calculations of the SRE. Our analysis demonstrates that the SRE of the entire system contains a universal constant term linked to the g-factor of  the boundary condition imposed by Bell-state measurements, while the mutual SRE exhibits universal logarithmic scaling with a coefficient determined by the scaling dimension of a boundary operator. These findings establish a field-theoretical framework for understanding the universal features of nonstabilizerness in quantum many-body systems.",
        slides: "slides/HOA2025_20min.pdf",
        video: "",
        poster: ""
    },
    {
        type: "seminar",
        title: "Quantum resources in critical quantum spin chains",
        authors: "Masahiro Hoshino, Masaki Oshikawa, Yuto Ashida",
        venue: "Elementary Particle Theory group seminar",
        location: "Kyushu university, Japan",
        date: "2025-5-22",
        format: "oral",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: ""
    },
    {
        type: "seminar",
        title: "Quantum resources in critical quantum spin chains",
        authors: "Masahiro Hoshino, Masaki Oshikawa, Yuto Ashida",
        venue: "Watanabe group seminar",
        location: "Tokyo, Japan",
        date: "2025-5-12",
        format: "oral",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: ""
    },
    {
        type: "internationalconference",
        title: "Entanglement swapping in critical quantum spin chains",
        authors: "Masahiro Hoshino, Masaki Oshikawa, Yuto Ashida",
        venue: "APS Global Physics Summit",
        location: "Anaheim, USA",
        date: "2025-3-20",
        format: "oral",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: ""
    },
    {
        type: "internationalconference",
        title: "Entanglement swapping in critical quantum spin chains",
        authors: "Masahiro Hoshino, Masaki Oshikawa, Yuto Ashida",
        venue: "FoPM International Symposium",
        location: "Tokyo, Japan",
        date: "2025-2-18",
        format: "poster",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: ""
    },
    {
        type: "seminar",
        title: "Entanglement swapping in critical quantum spin chains",
        authors: "Masahiro Hoshino, Masaki Oshikawa, Yuto Ashida",
        venue: "Fundamental physics seminar",
        location: "Tokyo, Japan",
        date: "2024-12-16",
        format: "oral",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: ""
    },
    {
        type: "seminar",
        title: "Entanglement swapping in critical quantum spin chains",
        authors: "Masahiro Hoshino, Masaki Oshikawa, Yuto Ashida",
        venue: "Ito group seminar",
        location: "Tokyo, Japan",
        date: "2024-9-26",
        format: "oral",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: ""
    },
    {
        type: "domesticconference",
        title: "量子スピン鎖におけるエンタングルメントスワッピング",
        authors: "星野真宏, 押川正毅, 蘆田祐人",
        venue: "日本物理学会第79回年次大会",
        location: "北海道",
        date: "2024-9-16",
        format: "oral",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: ""
    },
    {
        type: "workshop",
        title: "Entanglement swapping in critical quantum spin chains",
        authors: "Masahiro Hoshino, Masaki Oshikawa, Yuto Ashida",
        venue: "The 3rd yound researchers' workshop of the Extreme Universe Collaboration",
        location: "Otaru, Japan",
        date: "2024-9-12",
        format: "poster",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: ""
    },
    {
        type: "domesticconference",
        title: "量子スピン鎖におけるエンタングルメントスワッピング",
        authors: "星野真宏, 押川正毅, 蘆田祐人",
        venue: "第69回物性若手夏の学校",
        location: "愛知",
        date: "2024-8-2",
        format: "poster",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: ""
    },
    {
        type: "domesticconference",
        title: "量子スピン鎖におけるエンタングルメントスワッピング",
        authors: "星野真宏, 押川正毅, 蘆田祐人",
        venue: "第69回物性若手夏の学校",
        location: "愛知",
        date: "2024-8-2",
        format: "oral",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: ""
    },
    {
        type: "domesticconference",
        title: "Population dynamicsにおける速度制限",
        authors: "星野真宏, 吉村耕平, 山岸純平, 伊藤創祐, 永山龍那",
        venue: "日本物理学会 第77回年次大会",
        location: "オンライン",
        date: "2022-3-17",
        format: "oral",
        status: "completed",
        abstract: "",
        slides: "",
        video: "",
        poster: ""
    }
];

// Current filter and sort state
let currentFilters = {
    type: 'all',
    status: 'all',
    format: 'all'
};

let currentSort = {
    field: 'date',
    order: 'desc'
};

// Format author names for display (same as publications)
function formatPresentationAuthors(authorString) {
    if (!authorString) return '';

    try {
        // Split authors by comma or "and"
        const authors = authorString.split(/,| and /).map(author => author.trim());

        // Make "Masahiro Hoshino" bold
        return authors.map(author => {
            if (author.includes('Masahiro Hoshino')) {
                return author.replace('Masahiro Hoshino', '<strong>Masahiro Hoshino</strong>');
            }
            if (author.includes('星野真宏')) {
                return author.replace('星野真宏', '<strong>星野真宏</strong>');
            }
            return author;
        }).join(', ');
    } catch (error) {
        console.warn('Error formatting authors:', error);
        return authorString || '';
    }
}

// Format date for display
function formatPresentationDate(dateString) {
    if (!dateString) return '';

    try {
        const date = new Date(dateString);
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        return date.toLocaleDateString('en-US', options);
    } catch (error) {
        console.warn('Error formatting date:', error);
        return dateString;
    }
}

// Get presentation type icon
function getPresentationTypeIcon(type) {
    const icons = {
        internationalconference: `<svg viewBox="0 0 16 16" fill="currentColor">
            <path d="M5 3a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0V3z"/>
            <path d="M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V14h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-1.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5z"/>
            <circle cx="13" cy="3" r="2" fill="currentColor" opacity="0.7"/>
        </svg>`,
        domesticconference: `<svg viewBox="0 0 16 16" fill="currentColor">
            <path d="M5 3a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0V3z"/>
            <path d="M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V14h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-1.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5z"/>
            <path d="M12 2h3v1h-3z" opacity="0.7"/>
            <path d="M12 4h3v1h-3z" opacity="0.7"/>
            <path d="M12 6h2v1h-2z" opacity="0.7"/>
        </svg>`,
        seminar: `<svg viewBox="0 0 16 16" fill="currentColor">
            <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2zM9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5v2z"/>
        </svg>`,
        poster: `<svg viewBox="0 0 16 16" fill="currentColor">
            <path d="M4 0h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H4z"/>
            <path d="M4.5 4h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1zM4.5 6h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1zM4.5 8h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1zM4.5 10h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1 0-1z"/>
        </svg>`,
        workshop: `<svg viewBox="0 0 16 16" fill="currentColor">
            <path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1h8zm-7.978-1A.261.261 0 0 1 7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002A.274.274 0 0 1 15 13H7.022zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM6.936 9.28a5.88 5.88 0 0 0-1.23-.247A7.35 7.35 0 0 0 5 9c-4 0-5 3-5 4 0 .667.333 1 1 1h4.216A2.238 2.238 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816zM4.92 10A5.493 5.493 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275zM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0zm3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>
        </svg>`,
        invited: `<svg viewBox="0 0 16 16" fill="currentColor">
            <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
            <path fill-rule="evenodd" d="M7.5 8a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4A.5.5 0 0 1 7.5 8zm0 2a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1-.5-.5z"/>
        </svg>`
    };

    return icons[type] || icons.internationalconference;
}

function getPresentationTypeLabel(type) {
    const labels = {
        internationalconference: 'International Conference',
        domesticconference: 'Domestic Conference',
        seminar: 'Seminar',
        workshop: 'Workshop',
        invited: 'Invited Talk'
    };

    return labels[type] || labels.internationalconference;
}

function getStatusBadge(status) {
    return status === 'upcoming'
        ? '<span class="status-badge status-upcoming">Upcoming</span>'
        : '<span class="status-badge">Completed</span>';
}

// Detect if a presentation is in Japanese (by checking title and venue for Japanese characters)
function isPresentationJapanese(presentation) {
    const jaRegex = /[\u3000-\u303F\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\uFF00-\uFFEF]/;
    return jaRegex.test(presentation.title) || jaRegex.test(presentation.venue);
}

// Filter and sort presentations
function filterAndSortPresentations() {
    let filtered = [...presentationsData];

    // Apply language filter: hide Japanese presentations when language is English
    if (typeof currentLanguage !== 'undefined' && currentLanguage === 'en') {
        filtered = filtered.filter(p => !isPresentationJapanese(p));
    }

    // Apply filters
    if (currentFilters.type !== 'all') {
        filtered = filtered.filter(p => p.type === currentFilters.type);
    }

    if (currentFilters.status !== 'all') {
        filtered = filtered.filter(p => p.status === currentFilters.status);
    }

    if (currentFilters.format !== 'all') {
        filtered = filtered.filter(p => p.format === currentFilters.format);
    }

    // Apply sorting
    filtered.sort((a, b) => {
        let aValue, bValue;

        switch (currentSort.field) {
            case 'date':
                aValue = new Date(a.date);
                bValue = new Date(b.date);
                break;
            case 'type':
                aValue = a.type;
                bValue = b.type;
                break;
            case 'status':
                aValue = a.status;
                bValue = b.status;
                break;
            case 'title':
                aValue = a.title.toLowerCase();
                bValue = b.title.toLowerCase();
                break;
            default:
                aValue = new Date(a.date);
                bValue = new Date(b.date);
        }

        if (aValue < bValue) return currentSort.order === 'asc' ? -1 : 1;
        if (aValue > bValue) return currentSort.order === 'asc' ? 1 : -1;
        return 0;
    });

    return filtered;
}

// Generate filter and sort controls
function generateControlsHTML() {
    return `
        <div class="presentations-controls">
            <div class="controls-desktop">
                <div>
                    <label for="sortField">Sort by</label>
                    <div class="sort-controls">
                        <select id="sortField">
                            <option value="date">Date</option>
                            <option value="type">Type</option>
                            <option value="status">Status</option>
                            <option value="title">Title</option>
                        </select>
                        <button id="sortOrder" title="Toggle sort order" aria-label="Toggle sort order">
                            ${currentSort.order === 'desc' ? '↓' : '↑'}
                        </button>
                    </div>
                </div>
                <div>
                    <label for="filterType">Type</label>
                    <select id="filterType">
                        <option value="all">All Types</option>
                        <option value="internationalconference">International</option>
                        <option value="domesticconference">Domestic</option>
                        <option value="seminar">Seminar</option>
                        <option value="workshop">Workshop</option>
                        <option value="invited">Invited</option>
                    </select>
                </div>
                <div>
                    <label for="filterStatus">Status</label>
                    <select id="filterStatus">
                        <option value="all">All Status</option>
                        <option value="upcoming">Upcoming</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
                <div>
                    <label for="filterFormat">Format</label>
                    <select id="filterFormat">
                        <option value="all">All Formats</option>
                        <option value="oral">Oral</option>
                        <option value="poster">Poster</option>
                    </select>
                </div>
                <button id="resetFilters">Reset</button>
            </div>
            <div id="resultsCounter"></div>
        </div>
    `;
}

// Generate presentations HTML
function generatePresentationsHTML() {
    const presentationsContainer = document.getElementById('presentations-list');
    if (!presentationsContainer) {
        console.warn('Presentations container not found');
        return;
    }

    // Generate controls
    const controlsHTML = generateControlsHTML();

    // Get filtered and sorted presentations
    const filteredPresentations = filterAndSortPresentations();

    let html = controlsHTML;

    // Generate presentation items
    const presentationsListHTML = filteredPresentations.map((presentation, index) => {
        try {
            const authors = formatPresentationAuthors(presentation.authors);
            const formattedDate = formatPresentationDate(presentation.date);
            const typeIcon = getPresentationTypeIcon(presentation.type);
            const typeLabel = getPresentationTypeLabel(presentation.type);
            const statusBadge = getStatusBadge(presentation.status);

            // Find original index for abstract modal
            const originalIndex = presentationsData.findIndex(p =>
                p.title === presentation.title &&
                p.date === presentation.date &&
                p.venue === presentation.venue
            );

            // Generate buttons based on available materials
            let buttons = [];

            // Slides button
            if (presentation.slides && presentation.slides !== '#') {
                buttons.push(`<a href="${presentation.slides}" class="pub-btn" target="_blank" rel="noopener">Slides</a>`);
            } else if (presentation.slides === '#') {
                buttons.push(`<a href="#" class="pub-btn" target="_blank" rel="noopener">Slides</a>`);
            }

            // Poster button
            if (presentation.poster && presentation.poster !== '#') {
                buttons.push(`<a href="${presentation.poster}" class="pub-btn" target="_blank" rel="noopener">Poster</a>`);
            } else if (presentation.poster === '#') {
                buttons.push(`<a href="#" class="pub-btn" target="_blank" rel="noopener">Poster</a>`);
            }

            // Abstract button
            if (presentation.abstract) {
                buttons.push(`<button class="pub-btn" onclick="openAbstract(${originalIndex})">Abstract</button>`);
            }

            // Video button
            if (presentation.video && presentation.video !== '#') {
                buttons.push(`<a href="${presentation.video}" class="pub-btn video-btn" target="_blank" rel="noopener">Video</a>`);
            }

            const buttonsHtml = buttons.length > 0 ? buttons.join(' ') : '';

            return `
                <div class="publication-item presentation-item">
                    <div class="publication-icon">
                        ${typeIcon}
                    </div>
                    <div class="publication-content">
                        <div class="publication-main">
                            <div class="presentation-header">
                                <span class="presentation-type">
                                    ${typeLabel}
                                </span>
                                ${statusBadge}
                            </div>
                            <div class="publication-title">${presentation.title}</div>
                            <div class="publication-authors">${authors}</div>
                            <div class="presentation-details">
                                ${presentation.venue}${presentation.location ? `, ${presentation.location}` : ''} · ${formattedDate}${presentation.format ? ` · ${presentation.format.charAt(0).toUpperCase() + presentation.format.slice(1)}` : ''}
                            </div>
                        </div>
                        ${buttonsHtml ? `<div class="publication-buttons">${buttonsHtml}</div>` : ''}
                    </div>
                </div>
            `;
        } catch (error) {
            console.warn('Error processing presentation:', error);
            return '';
        }
    }).join('');

    html += `<div class="presentations-list-content">${presentationsListHTML}</div>`;

    presentationsContainer.innerHTML = html;

    // Update results counter
    updateResultsCounter(filteredPresentations.length);

    // Add event listeners
    addControlEventListeners();
}

// Update results counter
function updateResultsCounter(count) {
    const counter = document.getElementById('resultsCounter');
    if (counter) {
        // Calculate total based on language filter
        let total = presentationsData.length;
        if (typeof currentLanguage !== 'undefined' && currentLanguage === 'en') {
            total = presentationsData.filter(p => !isPresentationJapanese(p)).length;
        }

        if (typeof currentLanguage !== 'undefined' && currentLanguage === 'ja') {
            counter.textContent = `${total}件中 ${count}件を表示`;
        } else {
            counter.textContent = `Showing ${count} of ${total} presentations`;
        }
    }
}

// Add event listeners for controls
function addControlEventListeners() {
    function bindSelect(id, state, key) {
        const select = document.getElementById(id);
        select.value = state[key];
        select.addEventListener('change', () => {
            state[key] = select.value;
            generatePresentationsHTML();
        });
    }

    bindSelect('sortField', currentSort, 'field');
    bindSelect('filterType', currentFilters, 'type');
    bindSelect('filterStatus', currentFilters, 'status');
    bindSelect('filterFormat', currentFilters, 'format');

    document.getElementById('sortOrder').addEventListener('click', () => {
        currentSort.order = currentSort.order === 'desc' ? 'asc' : 'desc';
        generatePresentationsHTML();
    });

    document.getElementById('resetFilters').addEventListener('click', () => {
        currentFilters = { type: 'all', status: 'all', format: 'all' };
        currentSort = { field: 'date', order: 'desc' };
        generatePresentationsHTML();
    });
}

// Open abstract modal
function openAbstract(index) {
    const presentation = presentationsData[index];

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'dialog-overlay';
    modal.style.opacity = '0';

    const modalContent = document.createElement('div');
    modalContent.className = 'dialog-panel';
    modalContent.innerHTML = `
        <div class="dialog-header">
            <div>
                <div class="presentation-type">${getPresentationTypeLabel(presentation.type)} Abstract</div>
                <h2>${presentation.title}</h2>
            </div>
            <button id="closeModal" aria-label="Close">×</button>
        </div>
        <div class="abstract-details">
            <div>${presentation.venue}${presentation.location ? `, ${presentation.location}` : ''}</div>
            <div>${formatPresentationDate(presentation.date)}</div>
        </div>
        <div>${presentation.abstract}</div>
    `;

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Add event listeners
    const closeModal = () => {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
        }, 300);
    };

    // Close modal events
    document.getElementById('closeModal').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    requestAnimationFrame(() => {
        modal.style.opacity = '1';
    });
}

// Initialize presentations when this script loads
document.addEventListener('DOMContentLoaded', function () {
    // Generate presentations immediately
    try {
        generatePresentationsHTML();
        console.log('Enhanced presentations with filtering generated successfully');
    } catch (error) {
        console.error('Error initializing enhanced presentations:', error);
    }
});
