const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu-button]');
const navigation = document.querySelector('[data-navigation]');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        navigation.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
    });
});

// Los enlaces a secciones saltan de inmediato y compensan la cabecera fija.
// Así no dependen del desplazamiento animado o de una hoja de estilos en caché.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;

        event.preventDefault();
        target.classList.add('visible');
        target.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));

        const headerHeight = header?.offsetHeight || 0;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetTop, left: 0, behavior: 'instant' });
        history.replaceState(null, '', link.getAttribute('href'));
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
document.querySelector('[data-year]').textContent = new Date().getFullYear();

// Añade el número con prefijo internacional, sin espacios ni el símbolo +.
// Ejemplo: const whatsappNumber = '34600111222';
const whatsappNumber = '34651888630';
const whatsappLinks = document.querySelectorAll('[data-whatsapp-link]');

if (whatsappNumber && whatsappLinks.length) {
    whatsappLinks.forEach((link) => {
        const message = encodeURIComponent(link.dataset.whatsappMessage || 'Hola Sergio, quiero información sobre el entrenamiento personalizado de Training SAF.');
        link.href = `https://wa.me/${whatsappNumber}?text=${message}`;
    });
}
