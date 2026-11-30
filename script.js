// Menu toggle
const menuBtn = document.getElementById('menuBtn');
const navMobile = document.getElementById('navMobile');

if (menuBtn && navMobile) {
    menuBtn.addEventListener('click', () => navMobile.classList.toggle('show'));
    document.addEventListener('click', (e) => {
        if (!menuBtn.contains(e.target) && !navMobile.contains(e.target)) {
            navMobile.classList.remove('show');
        }
    });
    navMobile.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => navMobile.classList.remove('show'));
    });
}

// Scroll reveal
function revealVisible() {
    document.querySelectorAll('.reveal:not(.revealed)').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 20) {
            el.classList.add('revealed');
        }
    });
}

window.addEventListener('scroll', revealVisible, { passive: true });
window.addEventListener('load', revealVisible);
revealVisible();

// Tabs
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab-panel');
const infoSection = document.getElementById('info');

function showTab(id) {
    tabs.forEach(t => t.classList.toggle('is-active', t.dataset.tab === id));
    panels.forEach(p => p.classList.toggle('is-active', p.id === id));
}

tabs.forEach(tab => {
    tab.addEventListener('click', () => showTab(tab.dataset.tab));
});

// Links like #tjanster or #priser open the right tab
function openTabFromHash(hash) {
    const target = hash && document.querySelector(hash);
    const panel = target && target.closest('.tab-panel');
    if (!panel) return false;
    showTab(panel.id);
    infoSection.scrollIntoView({ behavior: 'smooth' });
    return true;
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        if (openTabFromHash(link.getAttribute('href'))) e.preventDefault();
    });
});

openTabFromHash(location.hash);
