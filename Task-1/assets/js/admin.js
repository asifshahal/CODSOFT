/* ============================================================
   ADMIN PANEL — ADMIN.JS
   Password: Cit@2026
   Data stored in localStorage → read by main.js on portfolio
   ============================================================ */
'use strict';

const ADMIN_PASSWORD = 'Cit@2026';
const SESSION_KEY = 'adminSession';
const DATA_KEY = 'portfolioData';

/* ---- Default portfolio data -------------------------------- */
const DEFAULT_DATA = {
    info: {
        name: 'Mohamed Asif Shahal S',
        tagline: 'Crafting scalable digital experiences that blend clean code with stunning design.',
        location: 'Tamil Nadu, India',
        degree: 'B.Tech (CSE)',
        status: 'Open to Work',
        github: 'https://github.com/asifshahal',
        linkedin: 'https://www.linkedin.com/in/mohamed-asif-shahal-s-845854351/',
        instagram: 'https://www.instagram.com/asif_shahal?igsh=enZ1bzA0YmVlZTIx&utm_source=qr',
        twitter: 'https://twitter.com/',
        projectsCount: '6+',
        skillsCount: '12+',
    },
    roles: [
        'Full-Stack Developer',
        'Web Developer',
        'UI/UX Designer',
        'Video Editor',
    ],
    skills: [
        {
            category: 'Programming',
            icon: 'fa-terminal',
            color: 'cyan',
            items: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'Java'],
        },
        {
            category: 'Tools & Tech',
            icon: 'fa-wrench',
            color: 'purple',
            items: ['Bootstrap', 'Tailwind', 'PHP', 'MySQL', 'IoT'],
        },
        {
            category: 'Creative Skills',
            icon: 'fa-star',
            color: 'gold',
            items: ['UI/UX Design', 'Video Editing', 'Web3 Basics', 'Trading Analysis'],
        },
    ],
    projects: [
        { title: 'E-Commerce Web Application', desc: 'A fully functional e-commerce platform with product listings, cart management, user authentication, and admin panel for inventory management.', stack: 'HTML, CSS, JavaScript, PHP, MySQL', github: 'https://github.com/asifshahal', live: '#', icon: 'fa-cart-shopping' },
        { title: 'Interactive Image Gallery', desc: 'A dynamic image gallery with filter animations, lightbox preview, smooth transitions, and responsive masonry layout.', stack: 'HTML, CSS, JavaScript', github: 'https://github.com/asifshahal/Image-Gallery', live: '#', icon: 'fa-images' },
        { title: 'JvConstructZone', desc: 'A professional client website for a construction company featuring service pages, gallery, contact forms, and a fully responsive Bootstrap layout.', stack: 'HTML, CSS, JavaScript, Bootstrap', github: 'https://github.com/asifshahal', live: '#', icon: 'fa-building' },
        { title: 'Rug Hell', desc: 'A crypto-themed project with immersive particle animations, neon aesthetics, Web3 wallet connect UI, and interactive on-chain elements.', stack: 'HTML, CSS, JavaScript, Animations', github: 'https://github.com/asifshahal/Rug-Hell', live: '#', icon: 'fa-ethereum' },
        { title: 'Smart Parking System', desc: 'An IoT-based smart parking solution with real-time slot detection, database logging, and a Python backend for sensor data management.', stack: 'Python, IoT, MySQL', github: 'https://github.com/asifshahal', live: '#', icon: 'fa-car' },
        { title: 'Snake Game in Java', desc: 'A classic Snake game built with Java Swing featuring smooth controls, score tracking, increasing speed levels, and a polished UI.', stack: 'Java, Java Swing', github: 'https://github.com/asifshahal/Snake-Game-Using-Java', live: '#', icon: 'fa-gamepad' },
    ],
    about: {
        p1: "I'm a passionate Full-Stack Developer and UI/UX Designer currently pursuing B.Tech in Computer Science & Engineering at K. Ramakrishnan College of Technology (2024–2028).",
        p2: 'My expertise spans HTML, CSS, JavaScript, Python, and Java, backed by a strong foundation in Data Structures & Algorithms.',
        p3: 'Beyond coding, I explore UI/UX Design, Video Editing, Web3 Basics, and Trading Analysis — making me a versatile digital creator.',
        goal: 'Seeking opportunities as a Web Developer / Full-Stack Developer to deliver scalable digital solutions that make a real-world impact.',
        web3: 'Basics & DApps',
    },
    contact: {
        email: 'asifshahal@email.com',
        location: 'Tamil Nadu, India',
        availability: 'Open to Opportunities',
    },
};

/* ---- Helpers ---------------------------------------------- */
function getData() { try { return JSON.parse(localStorage.getItem(DATA_KEY)) || DEFAULT_DATA; } catch { return DEFAULT_DATA; } }
function saveData(d) { localStorage.setItem(DATA_KEY, JSON.stringify(d)); }
function isLoggedIn() { return sessionStorage.getItem(SESSION_KEY) === '1'; }
function setLoggedIn() { sessionStorage.setItem(SESSION_KEY, '1'); }
function clearSession() { sessionStorage.removeItem(SESSION_KEY); }

function showToast(msg = 'Changes saved!') {
    const t = document.getElementById('toast');
    const m = document.getElementById('toastMsg');
    m.textContent = msg;
    t.style.display = 'flex';
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.style.display = 'none', 2800);
}

/* ---- Boot ------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    if (isLoggedIn()) showDashboard();
    initLogin();
});

/* ============================================================
   LOGIN
   ============================================================ */
function initLogin() {
    const form = document.getElementById('loginForm');
    const input = document.getElementById('adminPassword');
    const errEl = document.getElementById('loginError');
    const toggleBtn = document.getElementById('togglePwd');

    toggleBtn.addEventListener('click', () => {
        const isText = input.type === 'text';
        input.type = isText ? 'password' : 'text';
        toggleBtn.innerHTML = `<i class="fa-solid fa-eye${isText ? '' : '-slash'}"></i>`;
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        if (input.value === ADMIN_PASSWORD) {
            setLoggedIn();
            errEl.style.display = 'none';
            showDashboard();
        } else {
            errEl.style.display = 'flex';
            input.value = '';
            input.focus();
        }
    });
}

/* ============================================================
   DASHBOARD
   ============================================================ */
function showDashboard() {
    document.getElementById('loginScreen').style.display = 'none';
    const app = document.getElementById('adminApp');
    app.style.display = 'grid';

    loadAllForms();
    initTabs();
    initSave();
    initLogout();
}

/* ---- Tabs -------------------------------------------------- */
const TAB_TITLES = {
    info: 'Personal Info',
    roles: 'Typing Roles',
    skills: 'Skills',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact Info',
};

function initTabs() {
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const tab = link.dataset.tab;
            document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
            document.getElementById(`tab-${tab}`).classList.add('active');
            document.getElementById('adminPageTitle').textContent = TAB_TITLES[tab] || tab;
        });
    });
}

/* ---- Save -------------------------------------------------- */
function initSave() {
    document.getElementById('globalSaveBtn').addEventListener('click', () => {
        const d = getData();
        collectInfo(d);
        collectRoles(d);
        collectSkills(d);
        collectProjects(d);
        collectAbout(d);
        collectContact(d);
        saveData(d);
        showToast('✓ Changes saved & live on your portfolio!');
    });
}

function initLogout() {
    document.getElementById('logoutBtn').addEventListener('click', () => {
        clearSession();
        document.getElementById('adminApp').style.display = 'none';
        document.getElementById('loginScreen').style.display = 'flex';
        document.getElementById('adminPassword').value = '';
    });
}

/* ============================================================
   LOAD ALL FORMS
   ============================================================ */
function loadAllForms() {
    const d = getData();
    loadInfo(d);
    loadRoles(d);
    loadSkills(d);
    loadProjects(d);
    loadAbout(d);
    loadContact(d);
}

/* ---- Info -------------------------------------------------- */
function loadInfo(d) {
    const i = d.info || {};
    setValue('info-name', i.name);
    setValue('info-tagline', i.tagline);
    setValue('info-location', i.location);
    setValue('info-degree', i.degree);
    setValue('info-status', i.status);
    setValue('info-github', i.github);
    setValue('info-linkedin', i.linkedin);
    setValue('info-instagram', i.instagram);
    setValue('info-twitter', i.twitter);
    setValue('info-projects-count', i.projectsCount);
    setValue('info-skills-count', i.skillsCount);
}

function collectInfo(d) {
    d.info = {
        name: getValue('info-name'),
        tagline: getValue('info-tagline'),
        location: getValue('info-location'),
        degree: getValue('info-degree'),
        status: getValue('info-status'),
        github: getValue('info-github'),
        linkedin: getValue('info-linkedin'),
        instagram: getValue('info-instagram'),
        twitter: getValue('info-twitter'),
        projectsCount: getValue('info-projects-count'),
        skillsCount: getValue('info-skills-count'),
    };
}

/* ---- Roles ------------------------------------------------- */
function loadRoles(d) {
    renderRoles(d.roles || []);
    const addBtn = document.getElementById('addRoleBtn');
    addBtn.onclick = () => {
        const input = document.getElementById('newRole');
        const val = input.value.trim();
        if (!val) return;
        const current = getData();
        current.roles = current.roles || [];
        current.roles.push(val);
        saveData(current);
        input.value = '';
        renderRoles(current.roles);
    };
}

function renderRoles(roles) {
    const el = document.getElementById('rolesList');
    el.innerHTML = '';
    roles.forEach((r, i) => {
        const tag = document.createElement('div');
        tag.className = 'tag-item';
        tag.innerHTML = `<span>${r}</span><button title="Remove" data-i="${i}"><i class="fa-solid fa-xmark"></i></button>`;
        tag.querySelector('button').onclick = () => {
            const d = getData(); d.roles.splice(i, 1); saveData(d); renderRoles(d.roles);
        };
        el.appendChild(tag);
    });
}

function collectRoles(d) {
    // roles already auto-saved on add/delete; re-read from DOM tags
    const tags = document.querySelectorAll('#rolesList .tag-item span');
    d.roles = [...tags].map(t => t.textContent.trim());
}

/* ---- Skills ------------------------------------------------ */
function loadSkills(d) {
    renderSkillsEditor(d.skills || []);
    document.getElementById('addSkillGroupBtn').onclick = () => {
        const current = getData();
        current.skills = current.skills || [];
        current.skills.push({ category: 'New Category', icon: 'fa-code', color: 'cyan', items: [] });
        saveData(current);
        renderSkillsEditor(current.skills);
    };
}

function renderSkillsEditor(skills) {
    const el = document.getElementById('skillsEditor');
    el.innerHTML = '';
    skills.forEach((grp, gi) => {
        const block = document.createElement('div');
        block.className = 'skill-group-block';
        block.innerHTML = `
      <div class="skill-group-header">
        <input type="text" class="sg-name" value="${esc(grp.category)}" placeholder="Category name" />
        <button class="btn-delete-group" title="Delete group"><i class="fa-solid fa-trash"></i></button>
      </div>
      <div class="skill-pills-admin" id="sg-pills-${gi}"></div>
      <div class="add-row">
        <input type="text" class="sg-new-skill" placeholder="Add skill (e.g. React)" />
        <button class="btn-add sg-add-btn"><i class="fa-solid fa-plus"></i> Add</button>
      </div>`;

        // Render existing pills
        const pillsEl = block.querySelector(`#sg-pills-${gi}`);
        grp.items.forEach((item, ii) => {
            pillsEl.appendChild(buildSkillPill(item, gi, ii));
        });

        // Delete group
        block.querySelector('.btn-delete-group').onclick = () => {
            const d = getData(); d.skills.splice(gi, 1); saveData(d); renderSkillsEditor(d.skills);
        };

        // Rename group
        block.querySelector('.sg-name').oninput = e => {
            const d = getData(); d.skills[gi].category = e.target.value; saveData(d);
        };

        // Add skill
        block.querySelector('.sg-add-btn').onclick = () => {
            const newSkillInput = block.querySelector('.sg-new-skill');
            const val = newSkillInput.value.trim();
            if (!val) return;
            const d = getData(); d.skills[gi].items.push(val); saveData(d);
            newSkillInput.value = '';
            renderSkillsEditor(d.skills);
        };

        el.appendChild(block);
    });
}

function buildSkillPill(item, gi, ii) {
    const pill = document.createElement('div');
    pill.className = 'skill-pill-item';
    pill.innerHTML = `<span>${esc(item)}</span><button title="Remove"><i class="fa-solid fa-xmark"></i></button>`;
    pill.querySelector('button').onclick = () => {
        const d = getData(); d.skills[gi].items.splice(ii, 1); saveData(d); renderSkillsEditor(d.skills);
    };
    return pill;
}

function collectSkills(d) {
    // Skills already auto-saved on mutations; just re-read from storage
    d.skills = getData().skills;
}

/* ---- Projects --------------------------------------------- */
function loadProjects(d) {
    renderProjects(d.projects || []);
    document.getElementById('addProjectBtn').onclick = () => {
        const current = getData();
        current.projects = current.projects || [];
        current.projects.push({ title: 'New Project', desc: '', stack: '', github: '#', live: '#', icon: 'fa-folder' });
        saveData(current);
        renderProjects(current.projects);
    };
}

function renderProjects(projects) {
    const el = document.getElementById('projectsList');
    el.innerHTML = '';
    projects.forEach((proj, pi) => {
        const card = document.createElement('div');
        card.className = 'project-admin-card';
        card.innerHTML = `
      <div class="project-card-toprow">
        <input type="text" class="pj-title" value="${esc(proj.title)}" placeholder="Project Title" />
        <button class="btn-delete-project"><i class="fa-solid fa-trash"></i> Delete</button>
      </div>
      <div class="project-fields">
        <div class="full">
          <label>Description</label>
          <textarea class="pj-desc" rows="3">${esc(proj.desc)}</textarea>
        </div>
        <div>
          <label>Tech Stack (comma-separated)</label>
          <input type="text" class="pj-stack" value="${esc(proj.stack)}" placeholder="HTML, CSS, JS" />
        </div>
        <div>
          <label>Icon (Font Awesome class)</label>
          <input type="text" class="pj-icon" value="${esc(proj.icon)}" placeholder="fa-folder" />
        </div>
        <div>
          <label>GitHub URL</label>
          <input type="url" class="pj-github" value="${esc(proj.github)}" placeholder="https://github.com/..." />
        </div>
        <div>
          <label>Live URL</label>
          <input type="url" class="pj-live" value="${esc(proj.live)}" placeholder="https://..." />
        </div>
      </div>`;

        card.querySelector('.btn-delete-project').onclick = () => {
            const d = getData(); d.projects.splice(pi, 1); saveData(d); renderProjects(d.projects);
        };

        el.appendChild(card);
    });
}

function collectProjects(d) {
    const cards = document.querySelectorAll('.project-admin-card');
    d.projects = [...cards].map(card => ({
        title: card.querySelector('.pj-title').value.trim(),
        desc: card.querySelector('.pj-desc').value.trim(),
        stack: card.querySelector('.pj-stack').value.trim(),
        icon: card.querySelector('.pj-icon').value.trim() || 'fa-folder',
        github: card.querySelector('.pj-github').value.trim() || '#',
        live: card.querySelector('.pj-live').value.trim() || '#',
    }));
}

/* ---- About ------------------------------------------------- */
function loadAbout(d) {
    const a = d.about || {};
    setValue('about-p1', a.p1);
    setValue('about-p2', a.p2);
    setValue('about-p3', a.p3);
    setValue('about-goal', a.goal);
    setValue('about-web3', a.web3);
}

function collectAbout(d) {
    d.about = {
        p1: getValue('about-p1'),
        p2: getValue('about-p2'),
        p3: getValue('about-p3'),
        goal: getValue('about-goal'),
        web3: getValue('about-web3'),
    };
}

/* ---- Contact ----------------------------------------------- */
function loadContact(d) {
    const c = d.contact || {};
    setValue('contact-email', c.email);
    setValue('contact-location', c.location);
    setValue('contact-availability', c.availability);
}

function collectContact(d) {
    d.contact = {
        email: getValue('contact-email'),
        location: getValue('contact-location'),
        availability: getValue('contact-availability'),
    };
}

/* ---- Utils ------------------------------------------------- */
function setValue(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined && val !== null) el.value = val;
}

function getValue(id) {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
}

function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
