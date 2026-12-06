/* Add your confirmed credentials below. Save certificate images/PDFs in a
   certificates/ folder, then use the relative path in `file`.
   Categories: certification, seminar, training, eligibility.
   The page displays categories honestly until you publish real records.

   Copy this object INSIDE the array and replace the example fields:
   {
     title: 'Exact credential or event title',
     category: 'training',
     issuer: 'Name of issuing organization',
     date: '2026-11-20',           // YYYY-MM-DD; use '' if unknown
     description: 'What you learned or the qualification you earned.',
     file: 'certificates/your-certificate.jpg', // JPG, PNG, WebP or PDF; or ''
     credentialId: '',            // Optional; omit sensitive personal IDs
     expires: ''                  // Optional YYYY-MM-DD
   }
   For civil service, use your exact exam/eligibility title and category
   'eligibility'. For TESDA, use the exact qualification and issuing body.
   No pass status or qualification is assumed by the page.
*/
window.portfolioCredentials = [
  {
    title: 'Data Analytics Level III',
    category: 'certification',
    typeLabel: 'Certificate of Training',
    issuer: 'Philippine Academy of Technical Studies Inc.',
    date: '2026-12-01',
    description: 'Completed 120 hours of training under TESDA-prescribed standards.',
    file: 'tesda_cert.png',
    signaturesRedacted: true,
    credentialId: '',
    expires: ''
  },
  {
    title: 'Civil Service Professional Passer',
    category: 'eligibility',
    issuer: '',
    date: '',
    description: 'Professional-level civil service examination passer.',
    file: '',
    credentialId: '',
    expires: ''
  },
  {
    title: 'BITSCON: Bicol IT Student Congress 2024',
    category: 'seminar',
    topic: 'Student congress',
    symbol: 'community',
    issuer: 'Council of Deans for Information Technology Education, Inc. · CHED Region V',
    date: '2024-04-26',
    description: '',
    file: 'bitscon_cert.png',
    signaturesRedacted: true,
    credentialId: '',
    expires: ''
  },
  {
    title: 'Mastering Figma for UI/UX Web Prototyping',
    category: 'seminar',
    topic: 'UI/UX & prototyping',
    symbol: 'design',
    issuer: 'Camarines Norte State College · PRAXIS',
    date: '2025-11-24',
    description: '',
    file: 'figma_cert.png',
    signaturesRedacted: true,
    credentialId: '',
    expires: ''
  },
  {
    title: 'SYNC-IN-TECH Students’ Forum: Blockchain',
    category: 'seminar',
    topic: 'Blockchain',
    symbol: 'blockchain',
    issuer: 'Camarines Norte State College · PRAXIS & ITS',
    date: '2026-04-15',
    description: '',
    file: 'syncintech_cert.png',
    signaturesRedacted: true,
    credentialId: '',
    expires: ''
  },
  {
    title: 'IS WEB 3.0: Exploring Innovations in Web Development',
    category: 'seminar',
    topic: 'Web development',
    symbol: 'web',
    issuer: 'Camarines Norte State College · PRAXIS',
    date: '2025-05-07',
    description: '',
    file: 'isweb_cert.png',
    signaturesRedacted: true,
    credentialId: '',
    expires: ''
  }
];
