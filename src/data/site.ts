// Everything marked TODO is a placeholder: replace it before deploying.
export const site = {
  name: 'Rza Mirzayev',
  description:
    'Computer science MSc student at TU Dresden and research assistant at NCT Dresden. Computational pathology, computer vision and research software.',
  // Homepage opening: one string per paragraph. Plain HTML is allowed (it is your own text).
  intro: [
    'I study computer science for my master’s at <a href="https://tu-dresden.de/">TU Dresden</a> and work as a research assistant at the <a href="https://www.nct-dresden.de/en">National Center for Tumor Diseases (NCT) Dresden</a>.',
    'I work on computational pathology, computer vision and robotics, and write research software, from model training to evaluation and benchmarking.',
  ],
  // Links render in this order. An entry with an empty href is skipped.
  links: [
    { label: 'GitHub', href: 'https://github.com/rzadevv' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rza-mirzayev-527047284/' },
    { label: 'Email', href: 'mailto:rzamirzayevedu@gmail.com' },
    { label: 'CV', href: '' }, // Hidden on purpose: the PDF has a phone number. To publish a version without it, put it in public/cv.pdf and set '/cv.pdf'.
  ],
  // Shown on the homepage only when non-empty. One or two plain sentences.
  currently: '',
  experience: [
    { period: '2026 – now', role: 'Graduate research assistant', org: 'NCT Dresden, computational pathology', note: '' },
    { period: '2025 – now', role: 'MSc Computer Science', org: 'TU Dresden', note: '' },
    { period: '2025', role: 'Deep learning intern', org: 'Skolyn, Baku. Medical imaging', note: '' },
    { period: '2024 – 2025', role: 'Erasmus exchange, Computer Engineering', org: 'Yildiz Technical University, Istanbul', note: '' },
    { period: '2022 – 2025', role: 'Bachelor of Engineering Science, Computer Systems', org: 'Riga Technical University', note: '' },
  ],
};
