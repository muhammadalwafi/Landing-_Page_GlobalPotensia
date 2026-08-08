const yearElement = document.getElementById('current-year');
const navbar = document.getElementById('navbar');
const menuButton = document.getElementById('menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-link');


if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

function closeMobileMenu() {
    if (mobileMenu) {
        searchform.classList.toggle('active');
        mobileMenu.classList.remove('active');
    }
    if (menuButton) {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.innerHTML = '<i class="fas fa-bars"></i>';
    }
}

function toggleMobileMenu() {
    if (!mobileMenu || !menuButton) return;

    const isHidden = mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden');
    menuButton.setAttribute('aria-expanded', String(isHidden));
    menuButton.innerHTML = isHidden
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
}

if (menuButton) {
    menuButton.addEventListener('click', toggleMobileMenu);
}

if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
    });
}

document.addEventListener('click', (event) => {
    if (!mobileMenu || !menuButton) return;
    const clickedInsideMenu = mobileMenu.contains(event.target);
    const clickedButton = menuButton.contains(event.target);

    if (
        !clickedInsideMenu &&
        !clickedButton &&
        !mobileMenu.classList.contains('hidden')
    ) {
        closeMobileMenu();
    }
});

window.addEventListener('scroll', () => {
    if (!navbar) return;

    if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    const sections = document.querySelectorAll('main section[id]');
    let current = '';

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 140;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.includes(current)) {
            link.classList.add('active');
        }
    });
});

window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
        closeMobileMenu();
    }
});
