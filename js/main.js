// ===== VARIABLES GLOBALES =====
let isMenuOpen = false;
let lastScrollY = window.scrollY;

// ===== INICIALIZACIÓN =====
document.addEventListener("DOMContentLoaded", () => {
    initializeApp();
});

function initializeApp() {
    // Inicializar componentes
    initializeHeader();
    initializeScrollProgress();
    initializeParticles();
    initializeMobileNav();
    initializeScrollToTop();
    initializeAnimations();
    initializeSmoothScroll();
    initializeFormHandling();
    
    // Configurar event listeners
    setupEventListeners();
    
    console.log("🚀 Aplicación inicializada correctamente");
}

// ===== HEADER Y NAVEGACIÓN =====
function initializeHeader() {
    const header = document.getElementById("main-header");
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    
    if (!header || !menuToggle || !mainNav) return;
    
    // Efecto de scroll en header
    window.addEventListener("scroll", () => {
        if (window.scrollY > 100) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
    
    // Toggle del menú móvil
    menuToggle.addEventListener("click", () => {
        toggleMobileMenu();
    });
    
    // Cerrar menú al hacer clic en enlaces
    const navLinks = mainNav.querySelectorAll("a");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (isMenuOpen) {
                toggleMobileMenu();
            }
        });
    });
    
    // Cerrar menú al hacer clic fuera
    document.addEventListener("click", (e) => {
        if (isMenuOpen && !header.contains(e.target) && !menuToggle.contains(e.target)) {
            toggleMobileMenu();
        }
    });
}

function toggleMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    
    if (!menuToggle || !mainNav) return;
    
    isMenuOpen = !isMenuOpen;
    
    menuToggle.classList.toggle("active", isMenuOpen);
    mainNav.classList.toggle("mobile-open", isMenuOpen);
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    
    // Animación de entrada/salida
    if (isMenuOpen) {
        mainNav.style.display = "flex";
        setTimeout(() => {
            mainNav.style.opacity = "1";
        }, 10);
    } else {
        mainNav.style.opacity = "0";
        setTimeout(() => {
            mainNav.style.display = "none";
        }, 300);
    }
}

// ===== BARRA DE PROGRESO DE SCROLL =====
function initializeScrollProgress() {
    const progressBar = document.getElementById("scroll-progress");
    if (!progressBar) return;
    
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressBar.style.width = `${Math.min(scrollPercent, 100)}%`;
    });
}

// ===== SISTEMA DE PARTÍCULAS =====
function initializeParticles() {
    const particlesContainer = document.getElementById("particles");
    if (!particlesContainer) return;
    
    const particleCount = window.innerWidth > 768 ? 50 : 25;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
    
    // Crear nuevas partículas periódicamente
    setInterval(() => {
        if (particlesContainer.children.length < particleCount) {
            createParticle(particlesContainer);
        }
    }, 2000);
}

function createParticle(container) {
    const particle = document.createElement("div");
    particle.className = "particle";
    
    // Posición aleatoria
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (Math.random() * 10 + 15) + "s";
    particle.style.animationDelay = Math.random() * 5 + "s";
    
    // Tamaño aleatorio
    const size = Math.random() * 3 + 1;
    particle.style.width = size + "px";
    particle.style.height = size + "px";
    
    // Color aleatorio entre los colores principales
    const colors = ["#00f6ff", "#ff00e5", "#7c3aed"];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    container.appendChild(particle);
    
    // Remover partícula después de la animación
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 25000);
}

// ===== NAVEGACIÓN MÓVIL INFERIOR =====
function initializeMobileNav() {
    const mobileNavItems = document.querySelectorAll(".mobile-nav-item");
    if (!mobileNavItems.length) return;
    
    // Actualizar navegación activa basada en scroll
    const sections = ["hero", "proyecto", "proceso", "resultados"];
    
    window.addEventListener("scroll", () => {
        let currentSection = "";
        
        sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section) {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    currentSection = sectionId;
                }
            }
        });
        
        // Actualizar clases activas
        mobileNavItems.forEach(item => {
            const href = item.getAttribute("href");
            if (href === `#${currentSection}`) {
                item.classList.add("active");
            } else {
                item.classList.remove("active");
            }
        });
    });
}

// ===== BOTÓN SCROLL TO TOP =====
function initializeScrollToTop() {
    const scrollBtn = document.getElementById("scroll-to-top");
    if (!scrollBtn) return;
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            scrollBtn.classList.add("visible");
        } else {
            scrollBtn.classList.remove("visible");
        }
    });
    
    scrollBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ===== ANIMACIONES DE SCROLL =====
function initializeAnimations() {
    // Intersection Observer para animaciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animate-in");
                
                // Animación especial para pasos del proceso
                if (entry.target.classList.contains("process-step")) {
                    const delay = parseInt(entry.target.dataset.step) * 100;
                    setTimeout(() => {
                        entry.target.style.transform = "translateY(0)";
                        entry.target.style.opacity = "1";
                    }, delay);
                }
            }
        });
    }, observerOptions);
    
    // Observar elementos animables
    const animatableElements = document.querySelectorAll(".card, .process-step, .hero-content, .section-header, .highlight-card, .conclusion-card, .video-showcase, .contact-grid");
    animatableElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.6s ease";
        observer.observe(el);
    });
}

// ===== SCROLL SUAVE =====
function initializeSmoothScroll() {
    const links = document.querySelectorAll("a[href^=\"#\"]");
    
    links.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute("href").substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.getElementById("main-header").offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
}

// ===== MANEJO DE FORMULARIOS =====
function initializeFormHandling() {
    const form = document.querySelector(".contact-form .form");
    if (!form) return;
    
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        handleFormSubmit(form);
    });
    
    // Validación en tiempo real
    const inputs = form.querySelectorAll("input, textarea");
    inputs.forEach(input => {
        input.addEventListener("blur", () => {
            validateField(input);
        });
        
        input.addEventListener("input", () => {
            clearFieldError(input);
        });
    });
}

function handleFormSubmit(form) {
    const formData = new FormData(form);
    const data = {};
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    // Validar todos los campos
    let isValid = true;
    const inputs = form.querySelectorAll("input[required], textarea[required]");
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification("Por favor, completa todos los campos requeridos.", "error");
        return;
    }
    
    // Simular envío
    const submitBtn = form.querySelector("button[type=\"submit\"]");
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = "<i class=\"fas fa-spinner fa-spin\"></i> <span>Enviando...</span>";
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.innerHTML = "<i class=\"fas fa-check\"></i> <span>¡Enviado!</span>";
        showNotification("¡Mensaje enviado correctamente! Te contactaremos pronto.", "success");
        form.reset();
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }, 2000);
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = "";
    
    // Validación de campo requerido
    if (field.hasAttribute("required") && !value) {
        isValid = false;
        errorMessage = "Este campo es requerido.";
    }
    
    // Validación de email
    if (field.type === "email" && value) {
        const emailRegex = /^[^
@]+@[^
@]+\.[^
@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = "Por favor, ingresa un email válido.";
        }
    }
    
    // Mostrar/ocultar error
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    field.style.borderColor = "#ff4757";
    
    const errorDiv = document.createElement("div");
    errorDiv.className = "field-error";
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #ff4757;
        font-size: 0.8rem;
        margin-top: 0.25rem;
        display: block;
    `;
    
    field.parentNode.appendChild(errorDiv);
}

function clearFieldError(field) {
    field.style.borderColor = "";
    const errorDiv = field.parentNode.querySelector(".field-error");
    if (errorDiv) {
        errorDiv.remove();
    }
}

// ===== SISTEMA DE NOTIFICACIONES =====
function showNotification(message, type = "info") {
    // Remover notificación existente
    const existingNotification = document.querySelector(".notification");
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === "success" ? "check-circle" : type === "error" ? "exclamation-circle" : "info-circle"}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === "success" ? "#2ed573" : type === "error" ? "#ff4757" : "#00f6ff"};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animación de entrada
    setTimeout(() => {
        notification.style.transform = "translateX(0)";
    }, 10);
    
    // Cerrar notificación
    const closeBtn = notification.querySelector(".notification-close");
    closeBtn.addEventListener("click", () => {
        closeNotification(notification);
    });
    
    // Auto-cerrar después de 5 segundos
    setTimeout(() => {
        closeNotification(notification);
    }, 5000);
}

function closeNotification(notification) {
    notification.style.transform = "translateX(100%)";
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// ===== EVENT LISTENERS ADICIONALES =====
function setupEventListeners() {
    // Redimensionar ventana
    window.addEventListener("resize", () => {
        // Reinicializar partículas si es necesario
        const particlesContainer = document.getElementById("particles");
        if (particlesContainer && particlesContainer.children.length === 0) {
            initializeParticles();
        }
    });
    
    // Prevenir zoom en inputs en iOS
    if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
        const inputs = document.querySelectorAll("input, textarea, select");
        inputs.forEach(input => {
            input.addEventListener("focus", () => {
                input.style.fontSize = "16px";
            });
        });
    }
    
    // Mejorar accesibilidad con teclado
    document.addEventListener("keydown", (e) => {
        // Cerrar menú móvil con Escape
        if (e.key === "Escape" && isMenuOpen) {
            toggleMobileMenu();
        }
        
        // Scroll to top con Ctrl+Home
        if (e.ctrlKey && e.key === "Home") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    });
}

// ===== UTILIDADES =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== PERFORMANCE OPTIMIZATIONS =====
// Optimizar scroll events
const optimizedScrollHandler = throttle(() => {
    // Manejar eventos de scroll aquí si es necesario
}, 16); // ~60fps

window.addEventListener("scroll", optimizedScrollHandler);

// Lazy loading para imágenes (si se agregan)
function initializeLazyLoading() {
    const images = document.querySelectorAll("img[data-src]");
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove("lazy");
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ===== EASTER EGGS Y DETALLES ESPECIALES =====
let konamiCode = [];
const konamiSequence = [
    "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
    "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
    "KeyB", "KeyA"
];

document.addEventListener("keydown", (e) => {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(",") === konamiSequence.join(",")) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    showNotification("🎉 ¡Código Konami activado! ¡Eres un verdadero gamer!", "success");
    
    // Efecto especial de partículas
    const particlesContainer = document.getElementById("particles");
    if (particlesContainer) {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                createParticle(particlesContainer);
            }, i * 100);
        }
    }
}

// ===== ANALYTICS Y TRACKING (SIMULADO) =====
function trackEvent(eventName, properties = {}) {
    console.log(`📊 Evento: ${eventName}`, properties);
    // Aquí se integraría con Google Analytics, Mixpanel, etc.
}

// Trackear interacciones importantes
document.addEventListener("click", (e) => {
    if (e.target.matches(".btn-primary, .btn-secondary")) {
        trackEvent("button_click", {
            button_text: e.target.textContent.trim(),
            section: e.target.closest("section")?.id || "unknown"
        });
    }
});

console.log("🎨 EduTech - Página web cargada correctamente");
console.log("💡 Tip: Prueba el código Konami para una sorpresa!");

