// Projects Data
const projects = [
    {
        name: "E-Shop Pro",
        description: "Plataforma completa de e-commerce com carrinho de compras, pagamento integrado, painel administrativo e sistema de cupons. Interface moderna e responsiva.",
        image: "images/shop.webp",
        demoLink: "#",
        technologies: ["React", "Node.js", "MongoDB", "Stripe API"]
    },
    {
        name: "TaskFlow",
        description: "Aplicativo de gestão de tarefas em tempo real com drag-and-drop, colaboração em equipe, notificações e integração com calendário.",
        image: "images/task.webp",
        demoLink: "#",
        technologies: ["Vue.js", "Firebase", "Tailwind CSS", "PWA"]
    },
    {
        name: "WeatherDashboard",
        description: "Dashboard meteorológico interativo com previsões detalhadas, mapas de calor, gráficos históricos e alertas climáticos personalizados.",
        image: "images/dashboard.webp",
        demoLink: "#",
        technologies: ["JavaScript", "Chart.js", "OpenWeather API", "Leaflet"]
    },
    {
        name: "DevPortfolio Generator",
        description: "Ferramenta para desenvolvedores criarem portfólios profissionais automaticamente a partir do GitHub, com templates customizáveis.",
        image: "images/generator.webp",
        demoLink: "#",
        technologies: ["Next.js", "GraphQL", "Vercel", "TypeScript"]
    }
];

// Carousel Logic
let currentSlide = 0;
let autoSlideInterval;

function initCarousel() {
    const track = document.getElementById('carousel-track');
    const indicators = document.getElementById('carousel-indicators');
    
    // Generate slides
    track.innerHTML = projects.map((project, index) => `
        <div class="w-full flex-shrink-0 px-4">
            <div class="glass rounded-2xl overflow-hidden border border-slate-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20">
                <div class="relative h-64 md:h-80 overflow-hidden group">
                    <img src="${project.image}" alt="${project.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60"></div>
                    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-wrap justify-center gap-2 w-full px-4">
                        ${project.technologies.map(tech => `
                            <span class="px-3 py-1 bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 rounded-full text-xs font-medium text-blue-300">
                                ${tech}
                            </span>
                        `).join('')}
                    </div>
                </div>
                <div class="p-6 md:p-8">
                    <h3 class="text-2xl font-bold mb-3 text-white">${project.name}</h3>
                    <p class="text-gray-400 mb-6 leading-relaxed">${project.description}</p>
                </div>
            </div>
        </div>
    `).join('');
    
    // Generate indicators
    indicators.innerHTML = projects.map((_, index) => `
        <button onclick="goToSlide(${index})" class="w-3 h-3 rounded-full transition-all duration-300 ${index === 0 ? 'bg-blue-500 w-8' : 'bg-slate-600 hover:bg-slate-500'}"></button>
    `).join('');
    
    // Recreate icons for new content
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    startAutoSlide();
}

function updateCarousel() {
    const track = document.getElementById('carousel-track');
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update indicators
    const indicators = document.querySelectorAll('#carousel-indicators button');
    indicators.forEach((btn, index) => {
        if (index === currentSlide) {
            btn.className = 'w-8 h-3 rounded-full transition-all duration-300 bg-blue-500';
        } else {
            btn.className = 'w-3 h-3 rounded-full transition-all duration-300 bg-slate-600 hover:bg-slate-500';
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % projects.length;
    updateCarousel();
    resetAutoSlide();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + projects.length) % projects.length;
    updateCarousel();
    resetAutoSlide();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
    resetAutoSlide();
}

function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

// CAPTCHA Logic
let captchaAnswer = 0;

function generateCaptcha() {
    const operations = ['+', '-', '*'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    let num1, num2;
    
    switch(operation) {
        case '+':
            num1 = Math.floor(Math.random() * 20) + 1;
            num2 = Math.floor(Math.random() * 20) + 1;
            captchaAnswer = num1 + num2;
            break;
        case '-':
            num1 = Math.floor(Math.random() * 20) + 10;
            num2 = Math.floor(Math.random() * 10) + 1;
            captchaAnswer = num1 - num2;
            break;
        case '*':
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * 5) + 1;
            captchaAnswer = num1 * num2;
            break;
    }
    
    document.getElementById('captcha-question').textContent = `${num1} ${operation} ${num2} = ?`;
    document.getElementById('captcha-input').value = '';
    document.getElementById('captcha-error').classList.add('hidden');
}

function validateCaptcha() {
    const userAnswer = parseInt(document.getElementById('captcha-input').value);
    return userAnswer === captchaAnswer;
}

// Form Handling
function handleSubmit(e) {
    e.preventDefault();
    
    if (!validateCaptcha()) {
        document.getElementById('captcha-error').classList.remove('hidden');
        generateCaptcha();
        return;
    }
    
    // Simulate form submission
    const btn = document.getElementById('submit-btn');
    const originalContent = btn.innerHTML;
    btn.innerHTML = '<i data-lucide="loader-2" class="w-5 h-5 animate-spin"></i> Enviando...';
    btn.disabled = true;
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    setTimeout(() => {
        document.getElementById('contact-form').classList.add('hidden');
        document.getElementById('success-message').classList.remove('hidden');
        lucide.createIcons();
    }, 1500);
}

function resetForm() {
    document.getElementById('contact-form').reset();
    document.getElementById('contact-form').classList.remove('hidden');
    document.getElementById('success-message').classList.add('hidden');
    document.getElementById('submit-btn').disabled = false;
    document.getElementById('submit-btn').innerHTML = `
        <span>Enviar Mensagem</span>
        <i data-lucide="send" class="w-5 h-5 group-hover:translate-x-1 transition-transform"></i>
    `;
    generateCaptcha();
    lucide.createIcons();
}

// Navigation
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const navHeight = document.getElementById('navbar').offsetHeight;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - navHeight;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
    // Close mobile menu if open
    document.getElementById('mobile-menu').classList.add('hidden');
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg');
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
    } else {
        navbar.classList.remove('shadow-lg');
        navbar.style.background = 'rgba(255, 255, 255, 0.05)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    generateCaptcha();
    
    // Observe elements for animation
    document.querySelectorAll('.skill-card, .glass').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
    
    // Initial state for hero elements
    setTimeout(() => {
        document.querySelectorAll('.skill-card, .glass').forEach(el => {
            if (el.closest('#home')) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    }, 100);
});