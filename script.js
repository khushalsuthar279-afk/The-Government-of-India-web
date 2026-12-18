/* 1. Blue Splash Screen */
const splashOverlay = document.getElementById('splashOverlay');
function dismissSplash() {
    if (!splashOverlay.classList.contains('fade-out')) splashOverlay.classList.add('fade-out');
}
splashOverlay.addEventListener('click', dismissSplash);
setTimeout(dismissSplash, 2500);

/* 2. Header Scroll State */
const headerShell = document.getElementById('headerShell');
function updateHeaderScroll() {
    headerShell.classList.toggle('scrolled', window.scrollY > 60);
}
window.addEventListener('scroll', updateHeaderScroll);
updateHeaderScroll();

/* 3. Left Slide-Out Drawer Navigation */
const sideDrawer = document.getElementById('sideDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
function openDrawer() {
    sideDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
}
function closeDrawer() {
    sideDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
}
document.getElementById('menuBtn').addEventListener('click', openDrawer);
document.getElementById('drawerCloseBtn').addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);

function toggleSub(id) {
    document.getElementById(id).classList.toggle('open');
}

function showPage(pageId) {
    document.querySelectorAll('.page-view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById('page-' + pageId);
    if (target) target.classList.add('active');
    document.body.classList.toggle('subpage-active', pageId !== 'home');
    document.querySelectorAll('.sub-nav-strip a').forEach(a => {
        a.classList.toggle('active-link', a.dataset.nav === pageId);
    });
    closeDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateHeaderScroll();
}

/* 4. Animated Appear & Fade Quotes */
const quotes = [
    "Building a self-reliant, confident, and progressive India for every generation.",
    "Where ancient democratic heritage meets modern innovation and global leadership.",
    "Atma Nirbhar Bharat — empowering citizens, strengthening institutions, shaping tomorrow.",
    "From New Delhi to every corner of the nation: unity, transparency, and progress."
];
let quoteIdx = 0;
const quoteEl = document.getElementById('fadingQuote');
setInterval(() => {
    quoteEl.classList.add('hidden-quote');
    setTimeout(() => {
        quoteIdx = (quoteIdx + 1) % quotes.length;
        quoteEl.textContent = quotes[quoteIdx];
        quoteEl.classList.remove('hidden-quote');
    }, 900);
}, 4200);

/* 5. 10-Second Full-Width Slide-Down Form */
const welcomePanel = document.getElementById('welcomePanel');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
setTimeout(() => welcomePanel.classList.add('show'), 10000);
document.getElementById('closePanelBtn').addEventListener('click', () => welcomePanel.classList.remove('show'));

document.getElementById('panelForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const input = document.getElementById('panel-email');
    const err = document.getElementById('panel-email-error');
    const ok = document.getElementById('panel-success');
    if (!emailRegex.test(input.value.trim())) {
        input.classList.add('invalid');
        err.textContent = 'Please enter a valid email address.';
        ok.classList.remove('show');
    } else {
        input.classList.remove('invalid');
        err.textContent = '';
        ok.textContent = `Welcome to Atma Nirbhar Bharat! Updates will be sent to ${input.value.trim()}.`;
        ok.classList.add('show');
        this.reset();
    }
});

/* 6. XML Loader (administration.xml — no preview tag shown) */
const defaultXML = `<?xml version="1.0" encoding="UTF-8"?>
<government><administration>
    <branch><title>Executive Branch</title><head>President of India &amp; Prime Minister of India</head><summary>Comprising the President, Vice-President, and the Union Council of Ministers headed by the Prime Minister, responsible for national policy execution and governance.</summary><keyOffices><office>Rashtrapati Bhavan</office><office>Prime Minister's Office (PMO)</office><office>Cabinet Secretariat</office></keyOffices></branch>
    <branch><title>Legislative Branch — Parliament of India</title><head>Lok Sabha &amp; Rajya Sabha Secretariats</head><summary>The supreme legislative body of India consisting of the President and two Houses: Lok Sabha and Rajya Sabha.</summary><keyOffices><office>Speaker of the Lok Sabha</office><office>Chairman of the Rajya Sabha</office><office>Parliamentary Standing Committees</office></keyOffices></branch>
    <branch><title>Administrative &amp; Civil Services</title><head>Union Ministries &amp; Constitutional Bodies</head><summary>Dedicated ministries and constitutional bodies that implement welfare schemes and maintain public records.</summary><keyOffices><office>Ministry of Home Affairs</office><office>Ministry of Electronics &amp; IT</office><office>Election Commission of India</office></keyOffices></branch>
</administration></government>`;

function renderAdminXML(xmlText) {
    const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
    const container = document.getElementById('admin-container');
    container.innerHTML = '';
    Array.from(doc.getElementsByTagName('branch')).forEach(b => {
        const title = b.getElementsByTagName('title')[0]?.textContent || '';
        const head = b.getElementsByTagName('head')[0]?.textContent || '';
        const summary = b.getElementsByTagName('summary')[0]?.textContent || '';
        const offices = Array.from(b.getElementsByTagName('office')).map(o => `<li>${o.textContent}</li>`).join('');
        container.innerHTML += `<div class="card"><h2>${title}</h2><div class="meta">${head}</div><p>${summary}</p>${offices ? `<ul>${offices}</ul>` : ''}</div>`;
    });
}

fetch('administration.xml').then(r => { if (!r.ok) throw new Error(); return r.text(); }).then(renderAdminXML).catch(() => renderAdminXML(defaultXML));

/* 7. JSON Loader (initiatives.json — no preview tag shown) + Live News Search & Filter */
let allNewsItems = [];
const defaultJSON = {
    news: [
        { category: 'Parliament', date: 'December 17, 2026', title: 'Parliament Winter Session Advances Key Governance and Digital Reform Bills', summary: 'Lawmakers gather in New Delhi to deliberate legislative priorities supporting national growth, transparency, and citizen services.' },
        { category: 'Governance', date: 'December 16, 2026', title: 'Nationwide Expansion of Digital Public Infrastructure Across Rural Districts', summary: 'New initiatives streamline access to verified public records, welfare delivery, and e-governance portals.' },
        { category: 'Youth & Education', date: 'December 15, 2026', title: 'National Youth Parliament Invites Student Participation From Universities', summary: 'College and university students across India can engage in legislative simulations, civic research, and leadership tracks.' }
    ],
    initiatives: [
        { title: 'Atma Nirbhar Bharat', focus: 'Self-Reliance & Manufacturing', summary: 'Strengthening domestic production, innovation ecosystems, and entrepreneurship across India.' },
        { title: 'Digital Sansad & Open Parliament', focus: 'Transparency & Access', summary: 'Making legislative debates, committee reports, and parliamentary archives accessible to every citizen.' },
        { title: 'Youth Leadership & Civic Engagement', focus: 'Education & Research', summary: 'Empowering students and young professionals to participate in policy research and nation-building.' },
        { title: 'Digital India Infrastructure', focus: 'e-Governance', summary: 'Expanding secure digital identity, citizen service portals, and real-time public grievance redressal.' },
        { title: 'National Security & Modernization', focus: 'Sovereignty & Resilience', summary: 'Investing in modern defense readiness, cybersecurity resilience, and strategic infrastructure.' }
    ],
    gallery: [
        { title: 'Sansad Bhavan Emblem', caption: 'Architectural symbol of the Parliament of India.', image: 'indian-parliament-new-building-vector-icon_302321-4470.avif' },
        { title: 'Central Vista Heritage', caption: 'Core executive and legislative precinct of New Delhi.', image: 'indian-parliament-new-building-vector-icon_302321-4470.avif' },
        { title: 'National Digital Archive', caption: 'Visual chronicle of parliamentary milestones and outreach.', image: 'indian-parliament-new-building-vector-icon_302321-4470.avif' }
    ]
};

function renderNewsList() {
    const query = document.getElementById('newsSearchInput').value.trim().toLowerCase();
    const cat = document.getElementById('newsCategoryFilter').value;
    const filtered = allNewsItems.filter(item => {
        const matchCat = cat === 'ALL' || item.category === cat;
        const matchQ = !query || item.title.toLowerCase().includes(query) || item.summary.toLowerCase().includes(query);
        return matchCat && matchQ;
    });
    const container = document.getElementById('news-container');
    if (!filtered.length) {
        container.innerHTML = `<p style="padding:36px 0;color:#64748b;text-align:center;">No news releases match your search.</p>`;
        return;
    }
    container.innerHTML = filtered.map(i => `
        <article class="news-article-row">
            <h2>${i.title}</h2>
            <div class="news-meta">${i.category} &nbsp;|&nbsp; ${i.date}</div>
            <p>${i.summary}</p>
        </article>
    `).join('');
}

function renderJSONData(data) {
    allNewsItems = data.news || [];
    renderNewsList();
    document.getElementById('initiatives-container').innerHTML = (data.initiatives || []).map(i => `
        <div class="card"><h2>${i.title}</h2><div class="meta">${i.focus}</div><p>${i.summary}</p></div>
    `).join('');
    document.getElementById('gallery-container').innerHTML = (data.gallery || []).map(i => `
        <div class="gallery-item"><img src="${i.image}" alt="${i.title}"><h3>${i.title}</h3><p>${i.caption}</p></div>
    `).join('');
}

document.getElementById('newsSearchInput').addEventListener('input', renderNewsList);
document.getElementById('newsCategoryFilter').addEventListener('change', renderNewsList);

fetch('initiatives.json').then(r => { if (!r.ok) throw new Error(); return r.json(); }).then(renderJSONData).catch(() => renderJSONData(defaultJSON));

/* 8. Meet Your President Form Validation */
document.getElementById('presidentForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('pres-name').value.trim();
    const email = document.getElementById('pres-email').value.trim();
    const city = document.getElementById('pres-city').value.trim();
    const purpose = document.getElementById('pres-purpose').value;
    const msg = document.getElementById('pres-msg').value.trim();
    let valid = true;

    document.getElementById('pres-name-error').textContent = name.length >= 3 ? '' : (valid = false, 'Enter a valid full name.');
    document.getElementById('pres-email-error').textContent = emailRegex.test(email) ? '' : (valid = false, 'Enter a valid email address.');
    document.getElementById('pres-city-error').textContent = city.length >= 2 ? '' : (valid = false, 'Enter your city or state.');
    document.getElementById('pres-purpose-error').textContent = purpose ? '' : (valid = false, 'Select a purpose.');
    document.getElementById('pres-msg-error').textContent = msg.length >= 10 ? '' : (valid = false, 'Write at least 10 characters.');

    const ok = document.getElementById('president-success');
    if (valid) {
        ok.textContent = `Thank you, ${name}. Your request (${purpose}) has been submitted.`;
        ok.classList.add('show');
        this.reset();
    } else {
        ok.classList.remove('show');
    }
});

/* 9. Contact Us Form Validation */
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const topic = document.getElementById('con-topic').value;
    const prefix = document.getElementById('con-prefix').value;
    const fname = document.getElementById('con-fname').value.trim();
    const lname = document.getElementById('con-lname').value.trim();
    const email = document.getElementById('con-email').value.trim();
    const msg = document.getElementById('con-msg').value.trim();
    let valid = true;

    document.getElementById('con-topic-error').textContent = topic ? '' : (valid = false, 'Please select a subject.');
    document.getElementById('con-prefix-error').textContent = prefix ? '' : (valid = false, 'Please select a prefix.');
    document.getElementById('con-fname-error').textContent = fname.length >= 2 ? '' : (valid = false, 'Enter your first name.');
    document.getElementById('con-lname-error').textContent = lname.length >= 2 ? '' : (valid = false, 'Enter your last name.');
    document.getElementById('con-email-error').textContent = emailRegex.test(email) ? '' : (valid = false, 'Enter a valid email address.');
    document.getElementById('con-msg-error').textContent = msg.length >= 10 ? '' : (valid = false, 'Write at least 10 characters.');

    const ok = document.getElementById('contact-success');
    if (valid) {
        ok.textContent = `Thank you, ${prefix} ${fname} ${lname}. Your inquiry regarding "${topic}" has been submitted.`;
        ok.classList.add('show');
        this.reset();
    } else {
        ok.classList.remove('show');
    }
});
