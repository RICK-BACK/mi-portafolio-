document.addEventListener('DOMContentLoaded', () => {
    
    // Datos de lenguajes de programación
    const lenguajes = [
        { nombre: 'Python', icono: 'fab fa-python', porcentaje: '90%', ancho: '90%' },
        { nombre: 'Java', icono: 'fab fa-java', porcentaje: '80%', ancho: '80%' },
        { nombre: 'JavaScript', icono: 'fab fa-js', porcentaje: '75%', ancho: '75%' },
        { nombre: 'HTML', icono: 'fab fa-html5', porcentaje: '95%', ancho: '95%' },
        { nombre: 'CSS', icono: 'fab fa-css3-alt', porcentaje: '85%', ancho: '85%' },
        { nombre: 'SQL', icono: 'fas fa-database', porcentaje: '70%', ancho: '70%' }
    ];

    // Función para mostrar lenguajes
    window.toggleProgramacion = function() {
        const content = document.getElementById('programacion-content');
        const header = document.querySelector('.clickable');
        const icon = header.querySelector('.toggle-icon i');
        
        if (content.style.maxHeight === '0px' || content.style.maxHeight === '') {
            // Generar HTML si está vacío
            if (content.innerHTML.trim() === '') {
                content.innerHTML = lenguajes.map(lang => `
                    <div class="prog-card">
                        <i class="${lang.icono}"></i>
                        <span class="prog-name">${lang.nombre}</span>
                        <div class="prog-bar"><div class="prog-per" data-width="${lang.ancho}"></div></div>
                        <span class="prog-percent">${lang.porcentaje}</span>
                    </div>
                `).join('');
            }
            content.style.maxHeight = '500px';
            content.style.opacity = '1';
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
            
            // Animar barras
            setTimeout(() => {
                document.querySelectorAll('.prog-per').forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width');
                });
            }, 100);
        } else {
            content.style.maxHeight = '0';
            content.style.opacity = '0';
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        }
    };

    // Función para mostrar/ocultar Galería Multimedia
    window.toggleMultimedia = function() {
        const section = document.getElementById('multimedia-gallery');
        if (section.style.display === 'none' || section.style.display === '') {
            section.style.display = 'block';
            setTimeout(() => {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        } else {
            section.style.display = 'none';
        }
    };

    // Función para mostrar/ocultar Sistema Operativo
    window.toggleSistemaOperativo = function() {
        const section = document.getElementById('sistema-operativo');
        if (section.style.display === 'none' || section.style.display === '') {
            section.style.display = 'block';
            setTimeout(() => {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        } else {
            section.style.display = 'none';
        }
    };

    // Función para mostrar/ocultar Seguridad Industrial
    window.toggleSeguridad = function() {
        const content = document.getElementById('seguridad-content');
        const card = document.querySelector('.skill-card[onclick="toggleSeguridad()"]');
        const icon = card.querySelector('.toggle-icon i');
        
        if (content.style.maxHeight === '0px' || content.style.maxHeight === '') {
            content.style.maxHeight = '500px';
            content.style.opacity = '1';
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
        } else {
            content.style.maxHeight = '0';
            content.style.opacity = '0';
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        }
    };

    // Función para mostrar/ocultar CV completo
    window.toggleMiCV = function() {
        const section = document.getElementById('mi-cv');
        if (section.style.display === 'none' || section.style.display === '') {
            section.style.display = 'block';
            setTimeout(() => {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        } else {
            section.style.display = 'none';
        }
    };

    // Función para descargar/imprimir CV
    window.descargarCV = function() {
        // Mostrar la sección CV si está oculta
        const cvSection = document.getElementById('mi-cv');
        const wasHidden = cvSection.style.display === 'none' || cvSection.style.display === '';
        if (wasHidden) {
            cvSection.style.display = 'block';
        }
        
        // Esperar un momento y luego imprimir
        setTimeout(() => {
            window.print();
            // Ocultar nuevamente si estaba oculta
            if (wasHidden) {
                cvSection.style.display = 'none';
            }
        }, 300);
    };

    // 1. Loader
    setTimeout(() => {
        document.getElementById('loader').style.opacity = '0';
        setTimeout(() => document.getElementById('loader').style.display = 'none', 500);
    }, 1500);

    // Navegación activa al hacer click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Navegación activa por scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // 2. Escritura automática
    const typingText = document.getElementById('typing-text');
    const mensaje = "Estudiante de desarrollo de software enfocado en el desarrollo web. Construyendo proyectos y fortaleciendo mis habilidades en programación.";
    let charIndex = 0;
    function escribir() {
        if (charIndex < mensaje.length) {
            typingText.innerHTML += mensaje.charAt(charIndex);
            charIndex++;
            setTimeout(escribir, 45);
        }
    }
    setTimeout(escribir, 2200);

    // 3. Scroll: Barra de progreso y Parallax
    window.addEventListener('scroll', () => {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        document.getElementById("progress-bar").style.width = scrolled + "%";
        document.querySelector('.img-hero').style.transform = `translateY(${window.scrollY * 0.1}px)`;
    });

    // 4. Cursor Dinámico
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');
    window.addEventListener('mousemove', (e) => {
        dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`;
        outline.animate({ left: `${e.clientX}px`, top: `${e.clientY}px` }, { duration: 500, fill: "forwards" });
    });

    // 5. Toggles: Modo Oscuro y Seguridad
    document.getElementById('dark-mode-toggle').addEventListener('click', (e) => {
        e.preventDefault();
        document.body.classList.toggle('dark-theme');
    });

    document.getElementById('security-mode-toggle').addEventListener('click', (e) => {
        e.preventDefault();
        document.body.classList.toggle('security-theme');
        const icon = e.currentTarget.querySelector('i');
        icon.style.color = document.body.classList.contains('security-theme') ? '#f9d71c' : '';
    });

    // 6. Efecto Tilt 3D en Skill Cards
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = ( (rect.height / 2) - y ) / 10;
            const rotateY = ( x - (rect.width / 2) ) / 10;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });

    // 7. Observer para animaciones (Números, Skills, Cards)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                if (entry.target.tagName === 'H3') {
                    const target = +entry.target.getAttribute('data-target');
                    let actual = 0;
                    const animar = () => {
                        actual += target / 40;
                        if(actual < target) {
                            entry.target.innerText = Math.ceil(actual);
                            setTimeout(animar, 30);
                        } else { entry.target.innerText = target; }
                    };
                    animar();
                } else if (entry.target.classList.contains('skill-per') || entry.target.classList.contains('prog-per')) {
                    entry.target.style.width = entry.target.getAttribute('data-width');
                } else {
                    entry.target.classList.add('visible');
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.stat-item h3, .card-proyecto, .skill-card, .skill-per, .prog-per, .lista-conocimientos li').forEach(el => observer.observe(el));

    // 8. Easter Egg: Parker Mode
    let keys = "";
    window.addEventListener('keydown', (e) => {
        keys += e.key.toLowerCase();
        if (keys.includes("parker")) {
            alert("🎯 Parker Mode: ¡Precisión total activada!");
            document.body.style.filter = "sepia(0.3) saturate(1.5)";
            keys = "";
        }
        if (keys.length > 10) keys = "";
    });

    // 9. Modal y Buscador
    document.getElementById('btnBuscar').addEventListener('click', () => {
        const val = document.getElementById('inputBusqueda').value.toLowerCase();
        document.querySelectorAll('.card-proyecto').forEach(p => {
            p.style.display = p.querySelector('figcaption').innerText.toLowerCase().includes(val) ? "block" : "none";
        });
    });

    // Modal de imágenes
    const modal = document.getElementById('modalImagen');
    const modalImg = document.getElementById('imgFull');
    const captionModal = document.getElementById('caption-modal');
    const closeModal = document.querySelector('.cerrar-modal');

    document.querySelectorAll('.img-galeria').forEach(img => {
        img.onclick = () => {
            modal.style.display = "flex";
            modalImg.src = img.src;
            // Obtener la descripción desde el atributo data-descripcion
            const descripcion = img.getAttribute('data-descripcion') || '';
            captionModal.textContent = descripcion;
        };
    });

    // Para videos
    document.querySelectorAll('.video-card').forEach(video => {
        video.onclick = () => {
            modal.style.display = "flex";
            modalImg.src = ''; // Limpiar imagen
            const descripcion = video.getAttribute('data-descripcion') || '';
            captionModal.textContent = descripcion;
        };
    });

    closeModal.onclick = () => {
        modal.style.display = "none";
    };

    // Cerrar modal al hacer clic fuera
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    };
});