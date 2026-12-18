document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const menuMobile = document.getElementById('menu-mobile');

    if (menuToggle && menuMobile) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuMobile.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            const icon = menuToggle.querySelector('ion-icon');
            if (icon) {
                icon.setAttribute('name', isOpen ? 'close-outline' : 'menu-outline');
            }
        });

        menuMobile.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                menuMobile.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                const icon = menuToggle.querySelector('ion-icon');
                if (icon) {
                    icon.setAttribute('name', 'menu-outline');
                }
            });
        });
    }

    // Filtro de projetos
    const filterButtons = document.querySelectorAll('.filtro-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;

            filterButtons.forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');

            projectCards.forEach((card) => {
                const categories = (card.dataset.category || '').split(' ');
                const shouldShow = filter === 'all' || categories.includes(filter);
                card.classList.toggle('hidden', !shouldShow);
            });
        });
    });

    // Copiar e-mail
    const copyEmailBtn = document.getElementById('copy-email');
    const emailLink = document.getElementById('email-link');

    if (copyEmailBtn && emailLink) {
        copyEmailBtn.addEventListener('click', async () => {
            const email = emailLink.textContent.trim();
            const icon = copyEmailBtn.querySelector('ion-icon');

            try {
                await navigator.clipboard.writeText(email);
                copyEmailBtn.classList.add('copied');
                if (icon) icon.setAttribute('name', 'checkmark-outline');

                setTimeout(() => {
                    copyEmailBtn.classList.remove('copied');
                    if (icon) icon.setAttribute('name', 'copy-outline');
                }, 2000);
            } catch {
                window.location.href = `mailto:${email}`;
            }
        });
    }

    // Destaque do link ativo no menu conforme rolagem
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.menu-desktop a[href^="#"]');

    if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        navLinks.forEach((link) => {
                            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                        });
                    }
                });
            },
            { rootMargin: '-40% 0px -50% 0px' }
        );

        sections.forEach((section) => observer.observe(section));
    }
});
