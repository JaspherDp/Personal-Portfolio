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
    issuer: 'TESDA',
    date: '',
    description: '',
    file: '',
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
    title: 'BITSCON 2024',
    category: 'seminar',
    issuer: '',
    date: '',
    description: '',
    file: '',
    credentialId: '',
    expires: ''
  },
  {
    title: 'Mastering Figma for UI/UX Design',
    category: 'seminar',
    issuer: '',
    date: '',
    description: '',
    file: '',
    credentialId: '',
    expires: ''
  }
];
