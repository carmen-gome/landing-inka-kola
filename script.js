document.addEventListener('DOMContentLoaded', () => {

    // ==========================
    // NAVEGACIÓN ENTRE SECCIONES
    // ==========================
    const navLinks = document.querySelectorAll('.nav-link, .btn-contact');
    const sections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {

        link.addEventListener('click', (e) => {

            e.preventDefault();

            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const targetId = link.getAttribute('href').substring(1);

            sections.forEach(section => {
                section.style.display = "none";
            });

            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.style.display = "block";

                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }

        });

    });

    // Mostrar Home al iniciar
    sections.forEach(section => {
        section.style.display = "none";
    });

    document.getElementById("home").style.display = "block";


    // ==========================
    // FORMULARIO
    // ==========================
    const leadForm = document.getElementById('leadForm');

    if (leadForm) {

        leadForm.addEventListener('submit', (e) => {

            e.preventDefault();

            const nombre = document.getElementById("nombre").value;

            alert(
                `¡Gracias ${nombre}! 🥤\n\nBienvenido a la familia Inka Kola.\nPronto recibirás nuestras novedades y promociones.`
            );

            leadForm.reset();

        });

    }


    // ==========================
    // CONTADOR DE VISITAS
    // ==========================
    let visitas = localStorage.getItem("inka_visitas");

    if (!visitas) {
        visitas = 1;
    } else {
        visitas = parseInt(visitas) + 1;
    }

    localStorage.setItem("inka_visitas", visitas);

    document.getElementById("counter-display").textContent = visitas;


    // ==========================
    // RELOJ Y FECHA
    // ==========================
    function actualizarReloj() {

        const ahora = new Date();

        const fecha = ahora.toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const hora = ahora.toLocaleTimeString('es-ES');

        document.getElementById(
            "clock-display"
        ).textContent = `${fecha} | ${hora}`;

    }

    actualizarReloj();

    setInterval(actualizarReloj, 1000);


    // ==========================
    // MENSAJE SEGÚN LA HORA
    // ==========================
    const horaActual = new Date().getHours();

    if (horaActual < 12) {

        console.log("☀️ Buenos días. Disfruta una Inka Kola.");

    } else if (horaActual < 18) {

        console.log("🥤 Buenas tardes. El sabor del Perú te acompaña.");

    } else {

        console.log("🌙 Buenas noches. Comparte una Inka Kola con tu familia.");

    }


    // ==========================
    // EFECTO EN LAS TARJETAS
    // ==========================
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        card.addEventListener("mouseover", () => {

            card.style.transform = "translateY(-10px)";

        });

        card.addEventListener("mouseout", () => {

            card.style.transform = "translateY(0px)";

        });

    });


    // ==========================
    // MENSAJE DE BIENVENIDA
    // ==========================
    setTimeout(() => {

        alert(
            "🥤 ¡Bienvenido a Inka Kola!\n\nEl sabor del Perú que une generaciones."
        );

    }, 1000);

});