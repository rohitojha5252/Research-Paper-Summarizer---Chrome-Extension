export interface CitationInput {
  title: string;
  authors: string[];
  year?: string;
  journal?: string;
  doi?: string;
  url?: string;
}

export interface CitationResponse {
  apa: string;
  mla: string;
  ieee: string;
  bibtex: string;
}

function parseAuthors(authors: string[]) {
  return authors.map((author) => {
    const parts = author.trim().split(/\s+/);
    if (parts.length === 1) return { last: parts[0], first: '', initials: '' };
    
    const last = parts[parts.length - 1];
    const first = parts[0];
    const middleInitials = parts
      .slice(1, -1)
      .map((p) => p[0].toUpperCase() + '.')
      .join(' ');
      
    const firstInitial = first[0].toUpperCase() + '.';
    const initials = middleInitials ? `${firstInitial} ${middleInitials}` : firstInitial;

    return { last, first, initials };
  });
}

export const citationService = {
  generateCitations(input: CitationInput): CitationResponse {
    const { title, authors = [], year = new Date().getFullYear().toString(), journal = 'arXiv preprint', doi, url } = input;

    const parsedAuthors = parseAuthors(authors);
    
    // APA Format
    let apaAuthors = '';
    if (parsedAuthors.length === 0) {
      apaAuthors = 'Unknown Authors';
    } else if (parsedAuthors.length === 1) {
      apaAuthors = `${parsedAuthors[0].last}, ${parsedAuthors[0].initials}`;
    } else if (parsedAuthors.length === 2) {
      apaAuthors = `${parsedAuthors[0].last}, ${parsedAuthors[0].initials} & ${parsedAuthors[1].last}, ${parsedAuthors[1].initials}`;
    } else if (parsedAuthors.length > 2 && parsedAuthors.length <= 7) {
      apaAuthors = parsedAuthors.slice(0, -1).map(a => `${a.last}, ${a.initials}`).join(', ') + `, & ${parsedAuthors[parsedAuthors.length - 1].last}, ${parsedAuthors[parsedAuthors.length - 1].initials}`;
    } else {
      apaAuthors = parsedAuthors.slice(0, 6).map(a => `${a.last}, ${a.initials}`).join(', ') + ', ... & ' + `${parsedAuthors[parsedAuthors.length - 1].last}, ${parsedAuthors[parsedAuthors.length - 1].initials}`;
    }
    const apa = `${apaAuthors} (${year}). ${title}. ${journal}.${doi ? ` https://doi.org/${doi}` : url ? ` Retrieved from ${url}` : ''}`;

    // MLA Format
    let mlaAuthors = '';
    if (parsedAuthors.length === 0) {
      mlaAuthors = 'Unknown Authors';
    } else if (parsedAuthors.length === 1) {
      mlaAuthors = `${parsedAuthors[0].last}, ${parsedAuthors[0].first}`;
    } else if (parsedAuthors.length === 2) {
      mlaAuthors = `${parsedAuthors[0].last}, ${parsedAuthors[0].first}, and ${parsedAuthors[1].first} ${parsedAuthors[1].last}`;
    } else {
      mlaAuthors = `${parsedAuthors[0].last}, ${parsedAuthors[0].first}, et al`;
    }
    const mla = `${mlaAuthors}. "${title}." ${journal}, ${year}.${doi ? ` doi:${doi}.` : url ? ` ${url}.` : ''}`;

    // IEEE Format
    let ieeeAuthors = '';
    if (parsedAuthors.length === 0) {
      ieeeAuthors = 'Unknown Authors';
    } else if (parsedAuthors.length === 1) {
      ieeeAuthors = `${parsedAuthors[0].initials} ${parsedAuthors[0].last}`;
    } else if (parsedAuthors.length === 2) {
      ieeeAuthors = `${parsedAuthors[0].initials} ${parsedAuthors[0].last} and ${parsedAuthors[1].initials} ${parsedAuthors[1].last}`;
    } else if (parsedAuthors.length > 2 && parsedAuthors.length <= 6) {
      ieeeAuthors = parsedAuthors.slice(0, -1).map(a => `${a.initials} ${a.last}`).join(', ') + `, and ${parsedAuthors[parsedAuthors.length - 1].initials} ${parsedAuthors[parsedAuthors.length - 1].last}`;
    } else {
      ieeeAuthors = `${parsedAuthors[0].initials} ${parsedAuthors[0].last} et al.`;
    }
    const ieee = `${ieeeAuthors}, "${title}," ${journal}, ${year}.${doi ? ` doi: ${doi}.` : url ? ` Available: ${url}.` : ''}`;

    // BibTeX Format
    const primaryLast = parsedAuthors.length > 0 ? parsedAuthors[0].last.toLowerCase().replace(/[^a-z0-9]/g, '') : 'unknown';
    const firstWordTitle = title.trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, '');
    const bibKey = `${primaryLast}${year}${firstWordTitle}`;

    const bibAuthors = authors.join(' and ');
    const bibtex = `@article{${bibKey},
  author = {${bibAuthors}},
  title = {${title}},
  journal = {${journal}},
  year = {${year}}${doi ? `,\n  doi = {${doi}}` : ''}${url ? `,\n  url = {${url}}` : ''}
}`;

    return { apa, mla, ieee, bibtex };
  },
};