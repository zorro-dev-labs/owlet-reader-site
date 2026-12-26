// The schools and districts page (/schools/): free for schools, and what IT teams ask.
// Competitor prices are from each company's own pages, checked on SCHOOLS_UPDATED. Re-check before
// changing a number. That Owlet Reader is free must match index.html (#pricing), facts.mjs and llms.txt.

export const SCHOOLS_UPDATED = '2026-12-20';

const src = [
  ['https://www.everway.com/products/read-and-write-education/pricing/', 'Read&amp;Write pricing (Everway)'],
  ['https://www.mote.com/pricing/multiple/usd', 'Mote pricing'],
  ['https://support.mote.com/article/137-how-does-motes-pricing-work-for-teachers-schools-and-districts', 'How does Mote’s pricing work for teachers, schools and districts? (Mote support)'],
  ['https://www.helperbird.com/edu/', 'Helperbird for education'],
  ['https://www.naturalreaders.com/edu.html', 'NaturalReader for education'],
  ['https://speechify.com/blog/is-speechify-free-for-students/', 'Is Speechify free for students? (Speechify blog)'],
];
const n = (i) => `<sup><a href="#s${i}">${i}</a></sup>`;
const MAIL = 'mailto:support@owletreader.com';

export const schools = {
  slug: 'schools',
  path: '/schools/',
  title: 'Owlet Reader for Schools and Districts: Free Read-Aloud Tool',
  h1: 'Owlet Reader for schools and districts',
  eyebrow: 'Schools and districts',
  description: 'Owlet Reader is free for schools and districts: natural read-aloud voices, study tools and writing help for every student and teacher, with no accounts.',
  lead: 'Natural read-aloud voices, study tools and writing help for every student and teacher, free.',
  updated: SCHOOLS_UPDATED,
  published: SCHOOLS_UPDATED,
  stepsTitle: 'The short version',
  steps: [
    '<strong>Free for every student and teacher.</strong> Every feature is included.',
    '<strong>Nothing to order.</strong> No licence, invoice or application. Just install it.',
    '<strong>Nothing to manage.</strong> No accounts, no student data sent to us, and it installs from the Google Admin console.',
  ],
  body: `
<h2 id="pricing">Price</h2>
<p>Owlet Reader is free for schools, districts, libraries and literacy programs, with every voice and every feature, for as many students and teachers as you like. There’s no licence to apply for and no student records to send.</p>
<p>Questions about setting it up, or need a data privacy agreement looked at? <a href="${MAIL}?subject=School%20question">Email us</a>.</p>

<h2>How the price compares</h2>
<div class="table-scroll"><table>
<thead><tr><th scope="col">Product</th><th scope="col">School and district price</th><th scope="col">Teachers</th></tr></thead>
<tbody>
<tr><th scope="row" class="us">Owlet Reader</th><td class="us">Free</td><td class="us">Free</td></tr>
<tr><th scope="row">Read&amp;Write</th><td>K-12 district $2.75 per seat a year, with a minimum; school groups $18.30 per seat, minimum 150 seats${n(1)}</td><td>Free premium for K-12 teachers${n(1)}</td></tr>
<tr><th scope="row">Mote</th><td>$1,500 a year per school building, up to 1,000 seats; districts from $2,500, quoted${n(2)}${n(3)}</td><td>Unlimited $99 a year per person${n(2)}</td></tr>
<tr><th scope="row">Helperbird</th><td>$1,500 a year per school, every student and staff member; large districts quoted${n(4)}</td><td>Not listed</td></tr>
<tr><th scope="row">NaturalReader</th><td>Lite site licence from $3,300 for 2,000 users${n(5)}</td><td>Free group licence with free voices${n(5)}</td></tr>
<tr><th scope="row">Speechify</th><td>Quoted for schools; students get 25% off Premium ($139 a year)${n(6)}</td><td>Not listed</td></tr>
</tbody></table></div>

<h2>Why IT and privacy teams say yes</h2>
<ul>
  <li><strong>No student data is sent to us.</strong> Owlet Reader’s voices, text recognition, dictation and writing help run inside Chrome. Some system voices are online ones, such as Google’s in Chrome, and send the text to their provider to be spoken. There is no Owlet Reader server, account, analytics or advertising. Read the <a href="/privacy.html">privacy policy</a>.</li>
  <li><strong>No accounts or rostering.</strong> Install it for an organisational unit from the Google Admin console and students can start reading. <a href="/guides/read-aloud-for-teachers/">Setting up a class</a>.</li>
  <li><strong>Works offline</strong> and on filtered networks once a voice is downloaded, so slow Wi-Fi and exam rooms aren’t a problem.</li>
  <li><strong>Exam mode</strong> keeps reading aloud on and switches the dictionary, writing help and AI tools off, with an optional PIN. <a href="/guides/exam-mode-read-aloud/">How exam mode works</a>.</li>
</ul>

<div class="sources"><h2 id="sources">Sources</h2><ol>${src.map(([u, t], i) => `<li id="s${i + 1}"><a href="${u}" rel="noopener">${t}</a></li>`).join('')}</ol></div>
<p>Competitor prices are in US dollars, taken from each company’s own pages in December 2026. Products and prices change, so check their sites before you buy. Read&amp;Write, Mote, Helperbird, NaturalReader and Speechify are trademarks of their owners; Owlet Reader isn’t connected with them. If something here is wrong or out of date, <a href="${MAIL}">tell us</a> and we’ll fix it.</p>
`,
  faq: [
    ['How much does Owlet Reader cost a school or district?', 'Nothing. Every student and teacher can use every feature free.'],
    ['Do we need a licence or an account?', 'No. Install the extension, on one computer or for a whole organisational unit from the Google Admin console, and start reading.'],
    ['Do we have to send you student records?', 'No, and please don’t. We don’t need any information about students.'],
  ],
  cta: { title: 'Try it with a class first', text: 'It’s free, with every feature. Questions? Email support@owletreader.com.' },
  related: ['read-aloud-for-teachers', 'exam-mode-read-aloud', 'text-to-speech-for-dyslexia', 'owlet-reader-vs-read-and-write'],
};
