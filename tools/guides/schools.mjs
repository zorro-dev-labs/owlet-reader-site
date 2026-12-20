// The schools and districts page (/schools/): school pricing and free licences.
// Competitor prices are from each company's own pages, checked on SCHOOLS_UPDATED. Re-check before
// changing a number. The price itself must match index.html (#pricing), facts.mjs and llms.txt.

export const SCHOOLS_UPDATED = '2026-12-20';

const src = [
  ['https://www.everway.com/products/read-and-write-education/pricing/', 'Read&amp;Write pricing (Everway)'],
  ['https://www.mote.com/pricing/multiple/usd', 'Mote pricing'],
  ['https://support.mote.com/article/137-how-does-motes-pricing-work-for-teachers-schools-and-districts', 'How does Mote’s pricing work for teachers, schools and districts? (Mote support)'],
  ['https://www.helperbird.com/edu/', 'Helperbird for education'],
  ['https://www.naturalreaders.com/edu.html', 'NaturalReader for education'],
  ['https://speechify.com/blog/is-speechify-free-for-students/', 'Is Speechify free for students? (Speechify blog)'],
  ['https://nces.ed.gov/fastfacts/display.asp?id=372', 'Back-to-school statistics (NCES): 49.6 million public school students, 3.2 million teachers, fall 2022'],
];
const n = (i) => `<sup><a href="#s${i}">${i}</a></sup>`;
const MAIL = 'mailto:support@owletreader.com';

export const schools = {
  slug: 'schools',
  path: '/schools/',
  title: 'Owlet Reader for Schools and Districts: $1 per Teacher a Year',
  h1: 'Owlet Reader for schools and districts',
  eyebrow: 'Schools and districts',
  description: 'Owlet Reader costs schools and districts $1 per teacher a year, with every student included. Free licences for students who need reading support, teachers, Title I schools and libraries.',
  lead: 'Natural read-aloud voices, study tools and writing help for every student, at $1 per teacher a year. Students who need reading support, and the people who help them, get it free.',
  updated: SCHOOLS_UPDATED,
  published: SCHOOLS_UPDATED,
  stepsTitle: 'The short version',
  steps: [
    '<strong>Schools and districts pay $1 per teacher a year.</strong> Every student those teachers work with is included.',
    '<strong>Free licences</strong> for students who need reading support, for teachers and support staff, for Title I schools, and for libraries and literacy programs.',
    '<strong>Nothing to manage.</strong> No accounts, no student data leaving the device, and it installs from the Google Admin console.',
  ],
  body: `
<h2 id="pricing">Pricing</h2>
<div class="table-scroll"><table>
<thead><tr><th scope="col">Who</th><th scope="col" class="us">Price</th><th scope="col">What you get</th></tr></thead>
<tbody>
<tr><th scope="row">Schools and districts</th><td class="us"><strong>$1 per teacher a year</strong></td><td>Every student taught by those teachers, every feature, any number of schools</td></tr>
<tr><th scope="row">Eligible students, staff, schools and libraries</th><td class="us"><strong>Free</strong></td><td>Everything, for as long as you qualify. <a href="#free">Who’s eligible</a></td></tr>
<tr><th scope="row">Individuals</th><td class="us">Free for 90 days, then pay what you want, from $1</td><td>Everything, on your own computer</td></tr>
</tbody></table></div>
<p>Count the classroom teachers whose students will use Owlet Reader. Specialists, support staff and administrators don’t count, because they’re free. US public schools average about 15.5 students per teacher,${n(7)} so $1 per teacher works out to around 6.5 cents per student a year. A district with 10,000 students and 650 teachers pays $650 a year.</p>
<p>There’s no minimum order, and multi-year orders keep the same price. <a href="${MAIL}?subject=School%20quote">Email us</a> with the number of teachers for a quote or an invoice. Purchase orders are welcome.</p>

<h2 id="free">Free licences</h2>
<p>Owlet Reader should cost nothing for the people who need it most. These groups get it free, with every feature:</p>
<ul>
  <li><strong>Students who need reading support</strong>, such as students with an IEP or 504 plan, dyslexia or another reading difficulty. No diagnosis is needed. A teacher, SENCO or parent confirms by email. Please never send us medical or special education records.</li>
  <li><strong>Teachers and support staff</strong>: classroom teachers, reading specialists, speech-language therapists, special education and SEN staff, and assistive technology coordinators. Write to us from your school email address.</li>
  <li><strong>Title I schools</strong> in the US get a free licence for the whole school. Send us your school’s NCES ID. Outside the US, schools that serve mostly low-income families can ask too.</li>
  <li><strong>Public libraries, adult literacy programs and nonprofits</strong> that serve people with disabilities. Write from your organisation’s email address.</li>
</ul>
<p><strong>How to apply:</strong> email <a href="${MAIL}?subject=Free%20licence">support@owletreader.com</a> with the subject “Free licence”, say which group you’re in and, for a school or library, roughly how many people will use it. We’ll confirm by email. We only ask for what we need to check eligibility, and we don’t keep it longer than that.</p>

<h2>How the price compares</h2>
<div class="table-scroll"><table>
<thead><tr><th scope="col">Product</th><th scope="col">School and district price</th><th scope="col">Teachers</th></tr></thead>
<tbody>
<tr><th scope="row" class="us">Owlet Reader</th><td class="us">$1 per teacher a year, all their students included</td><td class="us">Free</td></tr>
<tr><th scope="row">Read&amp;Write</th><td>K-12 district $2.75 per seat a year, with a minimum; school groups $18.30 per seat, minimum 150 seats${n(1)}</td><td>Free premium for K-12 teachers${n(1)}</td></tr>
<tr><th scope="row">Mote</th><td>$1,500 a year per school building, up to 1,000 seats; districts from $2,500, quoted${n(2)}${n(3)}</td><td>Unlimited $99 a year per person${n(2)}</td></tr>
<tr><th scope="row">Helperbird</th><td>$1,500 a year per school, every student and staff member; large districts quoted${n(4)}</td><td>Not listed</td></tr>
<tr><th scope="row">NaturalReader</th><td>Lite site licence from $3,300 for 2,000 users${n(5)}</td><td>Free group licence with free voices${n(5)}</td></tr>
<tr><th scope="row">Speechify</th><td>Quoted for schools; students get 25% off Premium ($139 a year)${n(6)}</td><td>Not listed</td></tr>
</tbody></table></div>
<p>For the district of 10,000 students above, Read&amp;Write’s district rate of $2.75 per seat${n(1)} would come to $27,500 a year if every student had a seat. Owlet Reader would be $650.</p>

<h2>Why IT and privacy teams say yes</h2>
<ul>
  <li><strong>No student data leaves the device.</strong> Voices, text recognition, dictation and writing help run inside Chrome. There is no Owlet Reader server, account, analytics or advertising. Read the <a href="/privacy.html">privacy policy</a>.</li>
  <li><strong>No accounts or rostering.</strong> Install it for an organisational unit from the Google Admin console and students can start reading. <a href="/guides/read-aloud-for-teachers/">Setting up a class</a>.</li>
  <li><strong>Works offline</strong> and on filtered networks once a voice is downloaded, so slow Wi-Fi and exam rooms aren’t a problem.</li>
  <li><strong>Exam mode</strong> keeps reading aloud on and switches the dictionary, writing help and AI tools off, with an optional PIN. <a href="/guides/exam-mode-read-aloud/">How exam mode works</a>.</li>
</ul>

<div class="sources"><h2 id="sources">Sources</h2><ol>${src.map(([u, t], i) => `<li id="s${i + 1}"><a href="${u}" rel="noopener">${t}</a></li>`).join('')}</ol></div>
<p>Competitor prices are in US dollars, taken from each company’s own pages in December 2026. Products and prices change, so check their sites before you buy. Read&amp;Write, Mote, Helperbird, NaturalReader and Speechify are trademarks of their owners; Owlet Reader isn’t connected with them. If something here is wrong or out of date, <a href="${MAIL}">tell us</a> and we’ll fix it.</p>
`,
  faq: [
    ['How much does Owlet Reader cost a school or district?', '$1 per teacher a year. Every student those teachers work with is included, with every feature. There’s no minimum order.'],
    ['Who counts as a teacher?', 'Classroom teachers whose students will use Owlet Reader. Reading specialists, speech-language therapists, special education staff, assistive technology coordinators and administrators are free and don’t count.'],
    ['Can one teacher buy it for their own classes?', 'Yes. A teacher, or their school, pays $1 a year and every student in their classes is covered.'],
    ['Who can get Owlet Reader free?', 'Students who need reading support (such as an IEP, 504 plan or dyslexia, confirmed by a teacher or parent), teachers and support staff, Title I schools, public libraries, adult literacy programs and nonprofits serving people with disabilities. Email support@owletreader.com with the subject “Free licence”.'],
    ['Do we have to send student records to get a free licence?', 'No, and please don’t. A teacher, SENCO or parent confirming by email is enough.'],
    ['What happens when a licence or the trial ends?', 'Nothing is locked. The extension keeps working while you renew or decide.'],
  ],
  cta: { title: 'Try it with a class first', text: 'Install it free and use every feature for 90 days. When you’re ready, email support@owletreader.com for a quote or a free licence.' },
  related: ['read-aloud-for-teachers', 'exam-mode-read-aloud', 'text-to-speech-for-dyslexia', 'owlet-reader-vs-read-and-write'],
};
