// Complete Articles Database
const articlesDB = [
    {
        id: "0",
        category: "Engineering",
        date: "Nov 30, 2026 • 6 min read",
        title: "Architecting Scalable Front-End Systems with Clean CSS Grid & Vanilla JS",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=85",
        content: `
            <p>Modern web applications demand predictable layouts and fast load times without unnecessary framework overhead. By combining <strong>CSS Grid</strong> for macro-level page structures and <strong>Flexbox</strong> for micro-component alignment, developers achieve pixel-consistent interfaces across every viewport.</p>
            <p>Using semantic HTML5 landmarks paired with modular CSS custom properties (variables) makes theme switching, maintenance, and team collaboration dramatically faster and cleaner.</p>
        `
    },
    {
        id: "1",
        category: "UI/UX",
        date: "Nov 26, 2026 • 5 min read",
        title: "Building Cohesive Dark-Mode Design Systems",
        image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=800&q=80",
        content: `
            <p>A great dark-mode interface relies on subtle elevation contrast rather than harsh pure-black backgrounds. Layering deep slate tones (#070b14 for canvas, #0f172a for cards) gives interfaces natural visual depth.</p>
            <p>High-contrast emerald and cyan highlights draw user focus directly to primary calls to action while preserving comfortable readability during extended sessions.</p>
        `
    },
    {
        id: "2",
        category: "AI & Cloud",
        date: "Nov 21, 2026 • 4 min read",
        title: "Automating Developer Workflows with AI Agents",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
        content: `
            <p>AI-driven tooling is accelerating front-end prototyping, automated accessibility checks, and repetitive documentation tasks. Developers can iterate through layout variations in minutes instead of hours.</p>
            <p>Pairing AI speed with solid human engineering judgment ensures clean, secure, and maintainable production codebases.</p>
        `
    },
    {
        id: "3",
        category: "Engineering",
        date: "Nov 15, 2026 • 7 min read",
        title: "Client-Side Form Security & Regex Validation",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        content: `
            <p>Validating user input on the client side prevents malformed submissions and delivers immediate guidance. Regular expressions (Regex) verify email formats while trimming whitespace prevents empty payloads.</p>
            <p>Clear inline status messages build user confidence and ensure smooth communication between visitors and your team.</p>
        `
    },
    {
        id: "4",
        category: "Performance",
        date: "Nov 09, 2026 • 4 min read",
        title: "Zero-Lag Web Pages: Asset & Layout Optimization",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
        content: `
            <p>Cumulative Layout Shift (CLS) happens when images load without fixed container dimensions. Enforcing explicit heights alongside <code>object-fit: cover</code> guarantees rock-solid card proportions on every device.</p>
            <p>Keeping scripts lightweight and deferring non-critical work ensures instant interactivity right from the first paint.</p>
        `
    }
];

// 1. Reading Progress Bar & Active Nav Highlight
const scrollProgress = document.getElementById('scrollProgress');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;

    let currentId = 'home';
    sections.forEach(sec => {
        if (scrollTop >= sec.offsetTop - 140) {
            currentId = sec.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
});

// 2. Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
});

// 3. Search & Category Filter
const searchInput = document.getElementById('searchInput');
const filterPills = document.querySelectorAll('.pill');
const articleCards = document.querySelectorAll('.article-card');
const emptyState = document.getElementById('emptyState');
const resultsCounter = document.getElementById('resultsCounter');

let selectedCategory = 'all';

function updateArticlesView() {
    const term = searchInput.value.toLowerCase().trim();
    let count = 0;

    articleCards.forEach(card => {
        const cat = card.getAttribute('data-cat');
        const content = card.textContent.toLowerCase();
        const catMatch = selectedCategory === 'all' || cat === selectedCategory;
        const searchMatch = content.includes(term);

        if (catMatch && searchMatch) {
            card.style.display = 'flex';
            count++;
        } else {
            card.style.display = 'none';
        }
    });

    resultsCounter.textContent = `Showing ${count} article${count === 1 ? '' : 's'}`;
    emptyState.style.display = count === 0 ? 'block' : 'none';
}

searchInput.addEventListener('input', updateArticlesView);

filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
        filterPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        selectedCategory = pill.getAttribute('data-cat');
        updateArticlesView();
    });
});

// 4. Full Article Reader Modal
const readerModal = document.getElementById('readerModal');
const closeReader = document.getElementById('closeReader');

function openReaderModal(id) {
    const article = articlesDB.find(item => item.id === id);
    if (!article) return;

    document.getElementById('mCategory').textContent = article.category;
    document.getElementById('mDate').textContent = article.date;
    document.getElementById('mTitle').textContent = article.title;
    document.getElementById('mImage').src = article.image;
    document.getElementById('mBody').innerHTML = article.content;

    readerModal.classList.add('open');
}

document.querySelectorAll('.open-article').forEach(btn => {
    btn.addEventListener('click', () => openReaderModal(btn.getAttribute('data-id')));
});

closeReader.addEventListener('click', () => readerModal.classList.remove('open'));
readerModal.addEventListener('click', e => {
    if (e.target === readerModal) readerModal.classList.remove('open');
});

// 5. Bookmarks / Reading List Feature
let savedIds = [];
const savedCount = document.getElementById('savedCount');
const savedModal = document.getElementById('savedModal');
const savedListContainer = document.getElementById('savedListContainer');

document.querySelectorAll('.bookmark-icon').forEach(btn => {
    btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        if (savedIds.includes(id)) {
            savedIds = savedIds.filter(item => item !== id);
            btn.classList.remove('saved');
            btn.innerHTML = '<i class="far fa-bookmark"></i>';
        } else {
            savedIds.push(id);
            btn.classList.add('saved');
            btn.innerHTML = '<i class="fas fa-bookmark"></i>';
        }
        savedCount.textContent = savedIds.length;
    });
});

document.getElementById('openSavedBtn').addEventListener('click', () => {
    if (savedIds.length === 0) {
        savedListContainer.innerHTML = '<p style="color:#94a3b8;">No saved articles yet. Click the bookmark icon on any card to save it here.</p>';
    } else {
        savedListContainer.innerHTML = savedIds.map(id => {
            const art = articlesDB.find(a => a.id === id);
            return `
                <div class="saved-item">
                    <div>
                        <strong style="display:block;">${art.title}</strong>
                        <small style="color:#10b981;">${art.category}</small>
                    </div>
                    <button class="primary-btn" onclick="document.getElementById('savedModal').classList.remove('open'); openReaderModal('${art.id}')">Read</button>
                </div>
            `;
        }).join('');
    }
    savedModal.classList.add('open');
});

document.getElementById('closeSaved').addEventListener('click', () => savedModal.classList.remove('open'));
savedModal.addEventListener('click', e => {
    if (e.target === savedModal) savedModal.classList.remove('open');
});

// 6. Newsletter Form Validation
document.getElementById('newsletterForm').addEventListener('submit', e => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    const feedback = document.getElementById('newsletterFeedback');
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());

    if (!valid) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.style.color = '#f87171';
        return;
    }

    feedback.textContent = 'Subscribed! Check your inbox for the latest issue.';
    feedback.style.color = '#10b981';
    emailInput.value = '';
});

// 7. Contact Form Validation
document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const msg = document.getElementById('cMessage').value.trim();
    const feedback = document.getElementById('contactFeedback');
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !msg) {
        feedback.textContent = 'Please complete all fields before sending.';
        feedback.style.color = '#f87171';
        return;
    }

    if (!validEmail) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.style.color = '#f87171';
        return;
    }

    feedback.textContent = `Thank you, ${name}! Your message has been received.`;
    feedback.style.color = '#10b981';
    e.target.reset();
});