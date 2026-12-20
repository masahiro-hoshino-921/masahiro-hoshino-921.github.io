// publications.js - Publications functionality (BibTeX-based)

// Publications data in BibTeX format
const publicationsDataBibTeX = [
    `@unpublished{matsuda2026efficient,
      title={Efficient Sampling for Many-Body Fermionic Non-Gaussianity}, 
      author={Ryota Matsuda and Masahiro Hoshino and Yuto Ashida},
      year=2026,
      number={arXiv:2610.03492},
      eprint={2610.03492},
      archivePrefix={arXiv},
      primaryClass={quant-ph},
      doi={10.48550/arXiv.2610.03492},
      pdf={https://arxiv.org/pdf/2610.03492}, 
}`,
    `@unpublished{hoshino2026universal,
  title = {Universal Bound and Phase Transition in Many-Body Fermionic Non-Gaussianity},
  author = {Hoshino, Masahiro and Matsuda, Ryota and Ashida, Yuto},
  year = 2026,
  number = {arXiv:2610.02075},
  eprint = {2610.02075},
  primaryclass = {quant-ph},
  publisher = {arXiv},
  doi = {10.48550/arXiv.2610.02075},
  archiveprefix = {arXiv},
  pdf = {https://arxiv.org/pdf/2610.02075}
}
`,
    `@unpublished{matsuda2026quantum,
    title = {Quantum Computational Resources and Conformal Field Theory: Unifying Spins, Bosons, and Fermions},
    author = {Matsuda, Ryota and Hoshino, Masahiro and Ashida, Yuto},
    year = 2026,
    number = {arXiv:2607.05343},
    eprint = {2607.05343},
    primaryclass = {quant-ph},
    publisher = {arXiv},
    doi = {10.48550/arXiv.2607.05343},
    pdf = {https://arxiv.org/pdf/2607.05343}
}`,
    `@article{hoshino2026stabilizera,
    title = {Stabilizer Rényi Entropy Encodes Fusion Rules of Topological Defects and Boundaries},
    author = {Hoshino, Masahiro and Ashida, Yuto},
    journal = {Phys. Rev. Lett.},
    volume = {136},
    issue = {8},
    pages = {080402},
    numpages = {12},
    year = {2026},
    month = {Feb},
    publisher = {American Physical Society},
    doi = {10.1103/1tyr-rlbb},
    pdf ={https://journals.aps.org/prl/pdf/10.1103/1tyr-rlbb}
}`,
    `@article{hoshino2026stabilizer,
    title = {Stabilizer Rényi Entropy and Conformal Field Theory},
    author = {Hoshino, Masahiro and Oshikawa, Masaki and Ashida, Yuto},
    journal = {Phys. Rev. X},
    volume = {16},
    issue = {1},
    pages = {011037},
    numpages = {35},
    year = {2026},
    month = {Feb},
    publisher = {American Physical Society},
    doi = {10.1103/ylsz-dm3y},
    pdf = {https://journals.aps.org/prx/pdf/10.1103/ylsz-dm3y}
}`,
    `@article{hoshino2025entanglement,
    title = {Entanglement swapping in critical quantum spin chains},
    author = {Hoshino, Masahiro and Oshikawa, Masaki and Ashida, Yuto},
    year = {2025},
    journal = {Phys. Rev. B},
    volume = {111},
    number = {15},
    pages = {155143},
    publisher = {American Physical Society},
    doi = {10.1103/PhysRevB.111.155143},
    pdf = {https://journals.aps.org/prb/pdf/10.1103/PhysRevB.111.155143}
}`,
    `@article{hoshino2023geometric,
    title={Geometric speed limit for acceleration by natural selection in evolutionary processes},
    author={Hoshino, Masahiro and Nagayama, Ryuna and Yoshimura, Kohei and Yamagishi, Jumpei F and Ito, Sosuke},
    journal={Phys. Rev. Research},
    volume={5},
    number={2},
    pages={023127},
    year={2023},
    publisher={APS},
    doi = {10.1103/PhysRevResearch.5.023127},
    pdf = {https://journals.aps.org/prresearch/pdf/10.1103/PhysRevResearch.5.023127}
}`
];

// LaTeX to Unicode conversion
function convertLatexToUnicode(text) {
    if (!text) return text;

    // LaTeX accent commands mapping
    const latexToUnicode = {
        // Acute accents
        "{\\'a}": "á", "{\\'A}": "Á",
        "{\\'e}": "é", "{\\'E}": "É",
        "{\\'i}": "í", "{\\'I}": "Í",
        "{\\'o}": "ó", "{\\'O}": "Ó",
        "{\\'u}": "ú", "{\\'U}": "Ú",
        "{\\'y}": "ý", "{\\'Y}": "Ý",
        "{\\'c}": "ć", "{\\'C}": "Ć",
        "{\\'n}": "ń", "{\\'N}": "Ń",
        "{\\'s}": "ś", "{\\'S}": "Ś",
        "{\\'z}": "ź", "{\\'Z}": "Ź",

        // Grave accents
        "{\\`a}": "à", "{\\`A}": "À",
        "{\\`e}": "è", "{\\`E}": "È",
        "{\\`i}": "ì", "{\\`I}": "Ì",
        "{\\`o}": "ò", "{\\`O}": "Ò",
        "{\\`u}": "ù", "{\\`U}": "Ù",

        // Circumflex accents
        "{\\^a}": "â", "{\\^A}": "Â",
        "{\\^e}": "ê", "{\\^E}": "Ê",
        "{\\^i}": "î", "{\\^I}": "Î",
        "{\\^o}": "ô", "{\\^O}": "Ô",
        "{\\^u}": "û", "{\\^U}": "Û",

        // Diaeresis/umlaut
        '{\\"a}': "ä", '{\\"A}': "Ä",
        '{\\"e}': "ë", '{\\"E}': "Ë",
        '{\\"i}': "ï", '{\\"I}': "Ï",
        '{\\"o}': "ö", '{\\"O}': "Ö",
        '{\\"u}': "ü", '{\\"U}': "Ü",
        '{\\"y}': "ÿ", '{\\"Y}': "Ÿ",

        // Tilde
        "{\\~a}": "ã", "{\\~A}": "Ã",
        "{\\~n}": "ñ", "{\\~N}": "Ñ",
        "{\\~o}": "õ", "{\\~O}": "Õ",

        // Cedilla
        "{\\c{c}}": "ç", "{\\c{C}}": "Ç",

        // Other special characters
        "{\\aa}": "å", "{\\AA}": "Å",
        "{\\ae}": "æ", "{\\AE}": "Æ",
        "{\\o}": "ø", "{\\O}": "Ø",
        "{\\ss}": "ß",
        "{\\l}": "ł", "{\\L}": "Ł",

        // Alternative formats (without outer braces)
        "\\'a": "á", "\\'A": "Á",
        "\\'e": "é", "\\'E": "É",
        "\\'i": "í", "\\'I": "Í",
        "\\'o": "ó", "\\'O": "Ó",
        "\\'u": "ú", "\\'U": "Ú",
        "\\`a": "à", "\\`A": "À",
        "\\`e": "è", "\\`E": "È",
        "\\`i": "ì", "\\`I": "Ì",
        "\\`o": "ò", "\\`O": "Ò",
        "\\`u": "ù", "\\`U": "Ù",
        "\\^a": "â", "\\^A": "Â",
        "\\^e": "ê", "\\^E": "Ê",
        "\\^i": "î", "\\^I": "Î",
        "\\^o": "ô", "\\^O": "Ô",
        "\\^u": "û", "\\^U": "Û",
        '\\"a': "ä", '\\"A': "Ä",
        '\\"e': "ë", '\\"E': "Ë",
        '\\"i': "ï", '\\"I': "Ï",
        '\\"o': "ö", '\\"O': "Ö",
        '\\"u': "ü", '\\"U': "Ü",
        "\\~a": "ã", "\\~A": "Ã",
        "\\~n": "ñ", "\\~N": "Ñ",
        "\\~o": "õ", "\\~O": "Õ",
        "\\c{c}": "ç", "\\c{C}": "Ç",
        "\\aa": "å", "\\AA": "Å",
        "\\ae": "æ", "\\AE": "Æ",
        "\\o": "ø", "\\O": "Ø",
        "\\ss": "ß",
        "\\l": "ł", "\\L": "Ł"
    };

    let result = text;

    // Sort by length (longest first) to avoid partial matches
    const sortedKeys = Object.keys(latexToUnicode).sort((a, b) => b.length - a.length);

    for (const latexCmd of sortedKeys) {
        const regex = new RegExp(latexCmd.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
        result = result.replace(regex, latexToUnicode[latexCmd]);
    }

    return result;
}

function findBibTeXClosingBrace(source, openingIndex) {
    let depth = 1;
    for (let index = openingIndex + 1; index < source.length; index += 1) {
        const character = source[index];
        if (character === '\\') {
            index += 1;
        } else if (character === '{') {
            depth += 1;
        } else if (character === '}') {
            depth -= 1;
            if (depth === 0) return index;
        }
    }
    return -1;
}

// Parse the braced fields used by the publication and Hexagon Math entries.
function parseBibTeX(bibtexString) {
    const entry = {};

    const header = bibtexString.match(/^\s*@(\w+)\s*\{\s*([^,\s]+)\s*,/);
    if (!header) return entry;
    entry.type = header[1].toLowerCase();
    entry.key = header[2];

    const fieldStart = /(\w+)\s*=\s*\{/g;
    fieldStart.lastIndex = header[0].length;
    let match;
    while ((match = fieldStart.exec(bibtexString)) !== null) {
        const start = fieldStart.lastIndex;
        const end = findBibTeXClosingBrace(bibtexString, start - 1);
        if (end < 0) break;

        const value = bibtexString.slice(start, end).replace(/\s+/g, ' ').trim();
        entry[match[1].toLowerCase()] = convertLatexToUnicode(value);
        fieldStart.lastIndex = end + 1;
    }

    return entry;
}

// Format author names for display
function formatAuthors(authorString) {
    if (!authorString) return '';

    try {
        // Split authors by "and"
        const authors = authorString.split(' and ').map(author => {
            // Handle "Last, First" format
            if (author.includes(',')) {
                const parts = author.split(',').map(p => p.trim());
                return `${parts[1]} ${parts[0]}`;
            }
            return author.trim();
        });

        // Make "Masahiro Hoshino" bold
        return authors.map(author => {
            if (author.includes('Masahiro Hoshino')) {
                return author.replace('Masahiro Hoshino', '<strong>Masahiro Hoshino</strong>');
            }
            return author;
        }).join(', ');
    } catch (error) {
        console.warn('Error formatting authors:', error);
        return authorString || '';
    }
}

// Format journal/publication information
function formatJournal(entry) {
    let journal = '';
    let details = [];

    try {
        // Handle different entry types
        if (entry.type === 'misc' && (entry.eprint || entry.archiveprefix === 'arXiv' || entry.publisher === 'arXiv')) {
            // This is an arXiv preprint
            if (entry.number && entry.number.includes('arXiv:')) {
                journal = entry.number; // e.g., "arXiv:2503.13599"
            } else if (entry.eprint) {
                journal = `arXiv:${entry.eprint}`; // e.g., "arXiv:2503.13599"
            } else {
                journal = 'arXiv preprint';
            }

            // Add primary class if available
            if (entry.primaryclass) {
                details.push(`[${entry.primaryclass}]`);
            }

            // Add year
            if (entry.year) {
                details.push(`(${entry.year})`);
            }

            if (details.length > 0) {
                journal += ` ${details.join(' ')}`;
            }

        } else if (entry.type === 'misc') {
            // Other misc entries
            if (entry.publisher) {
                journal = entry.publisher;
            } else if (entry.howpublished) {
                journal = entry.howpublished;
            } else {
                journal = 'Miscellaneous';
            }

            if (entry.year) {
                journal += ` (${entry.year})`;
            }

        } else {
            // Regular journal articles
            journal = entry.journal || '';

            if (entry.volume) details.push(`<strong>${entry.volume}</strong>`);
            if (entry.number) details.push(`(${entry.number})`);  // Changed from 'issue' to 'number'
            if (entry.pages) details.push(entry.pages);

            if (details.length > 0) {
                journal += ` ${details.join(', ')}`;
            }

            if (entry.year) {
                journal += ` (${entry.year})`;
            }

            if (entry.note) {
                journal += `. ${entry.note}`;
            }
        }
    } catch (error) {
        console.warn('Error formatting journal:', error);
        journal = entry.journal || 'Unknown Journal';
        if (entry.year) {
            journal += ` (${entry.year})`;
        }
    }

    return journal;
}

// Generate publication HTML
function generatePublicationsHTML() {
    const publicationsContainer = document.getElementById('publications-list');
    if (!publicationsContainer) {
        console.warn('Publications container not found');
        return;
    }

    let html = '';

    publicationsDataBibTeX.forEach((bibtexString, index) => {
        try {
            const entry = parseBibTeX(bibtexString);
            const authors = formatAuthors(entry.author);
            const journal = formatJournal(entry);

            // Generate buttons based on entry type and available fields
            let buttons = [];

            // PDF button
            if (entry.pdf && entry.pdf !== '#') {
                buttons.push(`<a href="${entry.pdf}" class="pub-btn" target="_blank" rel="noopener">PDF</a>`);
            } else {
                buttons.push(`<a href="#" class="pub-btn" target="_blank" rel="noopener">PDF</a>`);
            }

            // Cite button (always available)
            buttons.push(`<button class="pub-btn" onclick="openCitation(${index})">Cite</button>`);

            // DOI button
            if (entry.doi) {
                buttons.push(`<a href="https://doi.org/${entry.doi}" class="pub-btn" target="_blank" rel="noopener">DOI</a>`);
            }

            // URL button (if available and not already covered by arXiv)
            if (entry.url && !(entry.type === 'misc' && entry.eprint)) {
                buttons.push(`<a href="${entry.url}" class="pub-btn video-btn" target="_blank" rel="noopener">URL</a>`);
            }

            const buttonsHtml = buttons.join('\n                        ');

            html += `
                <div class="publication-item">
                    <div class="publication-icon">
                        <svg viewBox="0 0 16 16" fill="currentColor">
                            <path d="M4 0h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H4z"/>
                            <path d="M4.5 4h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1zM4.5 6h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1zM4.5 8h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1zM4.5 10h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1 0-1z"/>
                        </svg>
                    </div>
                    <div class="publication-content">
                        <div class="publication-main">
                            <div class="publication-title">${entry.title || ''}</div>
                            <div class="publication-authors">${authors}</div>
                            <div class="publication-journal">${journal}</div>
                        </div>
                        <div class="publication-buttons">
                            ${buttonsHtml}
                        </div>
                    </div>
                </div>
            `;
        } catch (error) {
            console.warn('Error processing publication:', error);
        }
    });

    publicationsContainer.innerHTML = html;
}

// Remove website-only fields from the BibTeX shown to users
function getCitationBibTeX(bibtexString) {
    return bibtexString
        .split('\n')
        .filter(line => !/^\s*pdf\s*=/i.test(line))
        .join('\n')
        .replace(/,(\s*\n\})$/, '$1');
}

function openCitation(index) {
    showCitationDialog(getCitationBibTeX(publicationsDataBibTeX[index]));
}

function showCitationDialog(bibtex) {
    const japanese = document.documentElement.lang === 'ja';
    const modal = document.createElement('dialog');
    modal.className = 'dialog-panel citation-panel';
    modal.setAttribute('aria-labelledby', 'citation-title');
    modal.innerHTML = `
        <div class="dialog-header">
            <h2 id="citation-title">BibTeX</h2>
            <button id="closeModal" type="button" aria-label="${japanese ? '閉じる' : 'Close'}">×</button>
        </div>
        <pre id="bibtexContent"></pre>
        <div class="dialog-actions">
            <button id="copyBtn" type="button" class="pub-btn">${japanese ? 'コピー' : 'Copy'}</button>
            <button id="downloadBtn" type="button" class="pub-btn">${japanese ? '.bib をダウンロード' : 'Download .bib'}</button>
        </div>
    `;
    const content = modal.querySelector('#bibtexContent');
    content.textContent = bibtex;

    modal.addEventListener('close', () => modal.remove());
    modal.querySelector('#closeModal').addEventListener('click', () => modal.close());
    modal.addEventListener('click', (event) => {
        if (event.target !== modal) return;
        const bounds = modal.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) {
            modal.close();
        }
    });

    modal.querySelector('#copyBtn').addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(bibtex);
        } catch {
            const selection = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(content);
            selection.removeAllRanges();
            selection.addRange(range);
            if (!document.execCommand('copy')) return;
            selection.removeAllRanges();
        }

        modal.close();
        showNotification(japanese ? 'BibTeX をコピーしました。' : 'BibTeX citation copied to clipboard.');
    });

    modal.querySelector('#downloadBtn').addEventListener('click', () => {
        const entry = parseBibTeX(bibtex);
        const blob = new Blob([bibtex], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const filename = (entry.key || 'citation').replace(/[:/\\]/g, '-');
        link.href = url;
        link.download = `${filename}.bib`;
        modal.appendChild(link);
        link.click();
        modal.close();
        setTimeout(() => URL.revokeObjectURL(url), 0);
    });

    document.body.appendChild(modal);
    modal.showModal();
}

// Notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;

    document.body.appendChild(notification);

    requestAnimationFrame(() => {
        notification.style.opacity = '1';
    });

    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 200);
    }, 2500);
}

// Initialize publications when this script loads
document.addEventListener('DOMContentLoaded', function () {
    // Generate publications immediately
    try {
        generatePublicationsHTML();
        console.log('Publications generated successfully');
    } catch (error) {
        console.error('Error initializing publications:', error);
    }
});
