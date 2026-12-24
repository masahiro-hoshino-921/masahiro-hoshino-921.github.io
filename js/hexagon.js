// Paste Hexagon Math BibTeX entries inside this template, with one entry per block.
// To update a preprint to a new version, replace its existing entry with the new export.
const hexagonBibTeX = String.raw`
@misc{hexagon:2612.06618v1,
  title={Counting BPS states in the SUSY SYK model with a cubic supercharge},
  author={{Masahiro Hoshino}},
  key={hexagon:2612.06618v1},
  howpublished={Hexagon preprint hexagon:2612.06618v1},
  year={2026},
  note={Contributor credit: Masahiro Hoshino. Text origin: Primarily AI-generated. Some parts of this contribution, but not all, have been checked and understood by a human. Declared AI tools: Anthropic Claude Opus 5.5; Anthropic Claude Opus 5.6; OpenAI ChatGPT 6.3; Lean Lean 4},
  url={https://hexagonmath.org/2612.06618v1}
},
@misc{hexagon:2612.04834v1,
  title={Exponential violation of multiplicativity for fermionic Gaussian extent},
  author={{Masahiro Hoshino}},
  key={hexagon:2612.04834v1},
  howpublished={Hexagon preprint hexagon:2612.04834v1},
  year={2026},
  note={Contributor credit: Masahiro Hoshino. Text origin: Primarily AI-generated. Some parts of this contribution, but not all, have been checked and understood by a human. Declared AI tools: Anthropic Claude Opus 5.5; OpenAI ChatGPT 6.3},
  url={https://hexagonmath.org/2612.04834v1}
},
@misc{hexagon:2612.04682v1,
  title={Stabilizer Rényi entropies are magic monotones only at integer orders},
  author={{Masahiro Hoshino}},
  key={hexagon:2612.04682v1},
  howpublished={Hexagon preprint hexagon:2612.04682v1},
  year={2026},
  note={Contributor credit: Masahiro Hoshino. Text origin: Primarily AI-generated. Some parts of this contribution, but not all, have been checked and understood by a human. Declared AI tools: Anthropic Claude Opus 5.5; OpenAI ChatGPT 6.3},
  url={https\://hexagonmath.org/2612.04682v1}
}
`;

function readHexagonPreprints(source) {
    const preprints = [];
    const entryStart = /^[ \t]*@misc\s*\{/gim;
    let match;

    while ((match = entryStart.exec(source)) !== null) {
        const end = findBibTeXClosingBrace(source, entryStart.lastIndex - 1);
        if (end < 0) continue;

        const bibtex = source.slice(match.index, end + 1).trim();
        const entry = parseBibTeX(bibtex);
        if (entry.key && entry.title) preprints.push({ entry, bibtex });
        entryStart.lastIndex = end + 1;
    }

    const byIdentifier = new Intl.Collator('en', { numeric: true });
    return preprints.sort((left, right) => byIdentifier.compare(right.entry.key, left.entry.key));
}

function renderHexagonPreprint({ entry, bibtex }, template) {
    const item = template.content.firstElementChild.cloneNode(true);
    item.querySelector('.publication-title').textContent = entry.title;

    const credit = item.querySelector('.publication-authors');
    if (entry.author) {
        credit.querySelector('strong').textContent = entry.author.replace(/[{}]/g, '');
    } else {
        credit.remove();
    }

    const identifier = entry.year ? `${entry.key} (${entry.year})` : entry.key;
    item.querySelector('.publication-journal').textContent = identifier;

    const link = item.querySelector('a');
    const url = entry.url?.replace(/\\([:&%_#])/g, '$1');
    if (url?.startsWith('https://hexagonmath.org/')) {
        link.href = url;
    } else {
        link.remove();
    }
    item.querySelector('button').addEventListener('click', () => showCitationDialog(bibtex));

    const language = document.documentElement.lang;
    item.querySelectorAll('[data-en][data-ja]').forEach(element => {
        element.textContent = element.dataset[language];
    });

    return item;
}

document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('hexagon-list');
    const template = document.getElementById('hexagon-entry');
    const preprints = readHexagonPreprints(hexagonBibTeX);

    if (!preprints.length) {
        document.getElementById('hexagon-status').hidden = false;
        return;
    }

    list.replaceChildren(...preprints.map(preprint => renderHexagonPreprint(preprint, template)));
});
