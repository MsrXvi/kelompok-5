// STATE
let currentUser = null;
let currentSlide = 0;
const totalSlides = 7;

// DOM
const pages = {
    landing: document.getElementById('landingPage'),
    login: document.getElementById('loginPage'),
    dashboard: document.getElementById('dashboardPage'),
    presentation: document.getElementById('presentationPage'),
    about: document.getElementById('aboutPage')
};

// DUMMY USERS
const validUsers = {
    'kitty@email.com': 'kitty123'
};

// INIT
document.addEventListener('DOMContentLoaded', function() {
    checkSession();
    initSlides();
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (pages.presentation.classList.contains('active')) {
            switch(e.key) {
                case 'ArrowRight':
                case ' ':
                    e.preventDefault();
                    nextSlide();
                    break;
                case 'ArrowLeft':
                    prevSlide();
                    break;
                case 'Home':
                    goToDashboard();
                    break;
            }
        }
    });
}

function checkSession() {
    const savedUser = localStorage.getItem('kittyUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        document.getElementById('userName').textContent = currentUser.name;
        showPage('dashboard');
        return true;
    }
    return false;
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const messageEl = document.getElementById('loginMessage');
    
    if (!validUsers[email] || validUsers[email] !== password) {
        showMessage('Oops! Email atau password salah nih~ 😿', 'error');
        return;
    }
    
    currentUser = {
        email,
        name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1) + ' ✨'
    };
    
    localStorage.setItem('kittyUser', JSON.stringify(currentUser));
    document.getElementById('userName').textContent = currentUser.name;
    
    showMessage('Welcome to Kitty World, ' + currentUser.name + '! 🎉', 'success');
    
    setTimeout(() => showPage('dashboard'), 1500);
}

function showMessage(text, type) {
    const el = document.getElementById('loginMessage');
    el.textContent = text;
    el.className = `message ${type}`;
}

function showPage(pageName) {
    Object.values(pages).forEach(page => page.classList.remove('active'));
    pages[pageName].classList.add('active');
    
    if (pageName === 'presentation') {
        currentSlide = 0;
        updateSlide();
    }
}

function startJourney() {
    showPage('login');
}

function startPresentation() {
    showPage('presentation');
}

function goToDashboard() {
    showPage('dashboard');
}

function showAbout() {
    showPage('about');
}

function logout() {
    localStorage.removeItem('kittyUser');
    currentUser = null;
    showPage('landing');
}

// SLIDE SYSTEM - CUTE CONTENT ✨
function initSlides() {
    const container = document.getElementById('slideContainer');
    
    const slides = [
        // 1. Opening
        {
            title: "Selamat Datang di UI/UX World! 🎀",
            content: `
                <p style="font-size: 1.6rem; margin-bottom: 30px;">
                    Yuk jelajahi dunia <strong>UI</strong> & <strong>UX</strong> 
                    dengan gaya Hello Kitty yang super cute~ 💕
                </p>
                <div style="font-size: 1.8rem; color: #FF4D6D;">
                    <i class="fas fa-key"></i> Tekan → atau Spasi untuk lanjut
                    <br><i class="fas fa-home"></i> Home untuk kembali
                </div>
            `
        },
        // 2. Apa itu UI
        {
            title: "Apa itu UI? 👀",
            content: `
                <h2 style="color: #FF8BA7;">Yang kamu <strong>LIHAT</strong> 💖</h2>
                <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 40px; margin: 40px 0; align-items: center;">
                    <div>
                        <div style="font-size: 4rem; margin-bottom: 20px;">🎨</div>
                        <ul style="text-align: left;">
                            <li>📱 Tombol & Layout</li>
                            <li>🌈 Warna & Font</li>
                            <li>🖼️ Gambar & Icon</li>
                            <li>📐 Spacing & Size</li>
                        </ul>
                    </div>
                    <div>
                        <p style="font-size: 1.3rem;">
                            <strong>UI = "Tampilan Cantik"</strong> yang bikin aplikasi terlihat menarik~ ✨
                        </p>
                    </div>
                </div>
            `
        },
        // 3. Apa itu UX
        {
            title: "Apa itu UX? 💕",
            content: `
                <h2 style="color: #BFEAFF;">Yang kamu <strong>RASAKAN</strong> ✨</h2>
                <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 40px; margin: 40px 0; align-items: center;">
                    <div>
                        <div style="font-size: 4rem; margin-bottom: 20px;">🧠</div>
                        <ul style="text-align: left;">
                            <li>🎢 Alur penggunaan</li>
                            <li>😊 Rasa senang/stres</li>
                            <li>⚡ Kecepatan & kemudahan</li>
                            <li>🔄 Pengulangan penggunaan</li>
                        </ul>
                    </div>
                    <div>
                        <p style="font-size: 1.3rem;">
                            <strong>UX = "Perasaan Bahagia"</strong> saat pakai aplikasi~ 💖
                        </p>
                    </div>
                </div>
            `
        },
        // 4. Perbedaan UI vs UX
        {
            title: "UI vs UX 💖",
            content: `
                <table class="table-comparison">
                    <tr>
                        <th><div style="display: inline-flex; align-items: center; gap: 10px;">
                            <span style="font-size: 2rem;">👀</span> UI DESIGN
                        </div></th>
                        <th><div style="display: inline-flex; align-items: center; gap: 10px;">
                            <span style="font-size: 2rem;">💕</span> UX DESIGN
                        </div></th>
                    </tr>
                    <tr>
                        <td>🎨 Membuat cantik</td>
                        <td>🧠 Membuat mudah</td>
                    </tr>
                    <tr>
                        <td>📱 Visual elements</td>
                        <td>🎢 User journey</td>
                    </tr>
                    <tr>
                        <td>✨ "WOW, bagus!"</td>
                        <td>😍 "Aku suka pakai ini!"</td>
                    </tr>
                </table>
                <div style="font-size: 2rem; margin-top: 30px; color: #FF4D6D;">
                    💡 <strong>UI bagus ≠ UX bagus!</strong>
                </div>
            `
        },
        // 5. Studi Kasus
        {
            title: "Studi Kasus 💡",
            content: `
                <h2>Kenapa Hello Kitty Style? 🎀</h2>
                <div class="case-grid">
                    <div class="case-card case-good">
                        <div style="font-size: 3rem; margin-bottom: 20px;">✅</div>
                        <h3>Friendly & Welcoming</h3>
                        <ul style="text-align: left; margin-top: 15px;">
                            <li>😊 Mengurangi rasa tegang</li>
                            <li>💖 Visual relatable</li>
                            <li>🎀 Emotional connection</li>
                        </ul>
                    </div>
                </div>
            `
        },
        // 7. Kesimpulan
        {
            title: "Kesimpulan 💖",
            content: `
                <div style="font-size: 2.5rem; margin-bottom: 40px;">
                    <strong>✨ Takeaway Manis ✨</strong>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; margin: 40px 0;">
                    <div style="padding: 30px; background: rgba(255, 255, 255, 0.7); border-radius: 20px; border-left: 5px solid #FF4D6D;">
                        <div style="font-size: 3rem; margin-bottom: 15px;">🎨</div>
                        <strong>UI</strong> = Yang kelihatan cantik
                    </div>
                    <div style="padding: 30px; background: rgba(255, 255, 255, 0.7); border-radius: 20px; border-left: 5px solid #BFEAFF;">
                        <div style="font-size: 3rem; margin-bottom: 15px;">💕</div>
                        <strong>UX</strong> = Yang bikin hati senang
                    </div>
                </div>
            `
        },
        // 8. Thank You
        {
            title: "Terima Kasih! 🙌",
            content: `
                <div style="font-size: 3rem; color: #FF4D6D; margin-bottom: 30px;">
                    <i class="fas fa-heart"></i> Kelompok 5 <i class="fas fa-heart"></i>
                </div>
                <div style="font-size: 1.6rem; background: linear-gradient(45deg, #FF4D6D, #BFEAFF); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
                    Hello Kitty UXplorer 🎀
                </div>
                <p style="font-size: 1.3rem; margin-top: 20px; opacity: 0.9;">
                    Belajar UI/UX jadi lebih menyenangkan~ 💕
                </p>
            `
        }
    ];
    
    slides.forEach((slideData, index) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        slide.innerHTML = `<h1>${slideData.title}</h1>${slideData.content}`;
        container.appendChild(slide);
    });

    // Add metric cards style
    const style = document.createElement('style');
    style.textContent = `
        .metric-card {
            background: rgba(255, 255, 255, 0.9);
            padding: 40px 25px;
            border-radius: 25px;
            text-align: center;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            transition: all 0.3s ease;
        }
        .metric-card:hover {
            transform: translateY(-10px);
        }
        .metric-icon { font-size: 3rem; margin-bottom: 15px; }
        .metric-value { font-size: 2.5rem; font-weight: 700; color: #FF4D6D; margin-bottom: 10px; }
        .metric-label { color: #8B7E9A; font-size: 1.1rem; }
    `;
    document.head.appendChild(style);
}

function updateSlide() {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicator = document.getElementById('slideIndicator');
    const progress = document.getElementById('progressFill');
    
    slides.forEach((slide, index) => {
        slide.classList.remove('active', 'prev-slide');
        if (index === currentSlide) slide.classList.add('active');
        else if (index === currentSlide - 1) slide.classList.add('prev-slide');
    });
    
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;
    nextBtn.innerHTML = currentSlide === totalSlides - 1 ? 
        'Selesai <i class="fas fa-check"></i>' : 
        'Selanjutnya <i class="fas fa-chevron-right"></i>';
    
    indicator.textContent = `${currentSlide + 1} / ${totalSlides}`;
    const progressPercent = ((currentSlide + 1) / totalSlides) * 100;
    progress.style.width = progressPercent + '%';
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateSlide();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlide();
    }
}