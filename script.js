// Translations
const translations = {
    uz: {
        nav_problem: "Muammo & Yechim",
        nav_team: "Jamoa",
        nav_roadmap: "Roadmap",
        nav_calc: "Kalkulyator",
        hero_subtitle: "Orzular yo‘lida birinchi qadam",
        hero_desc: "Ayollar uchun biznes va ta’lim kreditlari bo‘yicha yagona intellektual platforma.",
        btn_start: "Boshlash",
        btn_learn: "Batafsil",
        hero_card_1: "AI Analitika",
        hero_card_2: "Ta'lim Krediti",
        hero_card_3: "Biznes Krediti",
        problem_title: "Muammo va Yechim",
        problem_card_title: "Muammo",
        problem_card_desc: "Ayollar uchun kredit ma'lumotlarining tarqoqligi va moliyaviy savodxonlik yetishmasligi.",
        solution_card_title: "Yechim",
        solution_card_desc: "Yagona AI platforma, shaxsiy yordamchi va moliyaviy rejalashtirish vositalari.",
        team_title: "Bizning Jamoa",
        why_us_title: "Nega Biz?",
        roadmap_title: "Rivojlanish Rejasi",
        tools_title: "Moliyaviy Vositalar",
        calc_title: "Kapital Budgeting Kalkulyatori",
        calc_invest: "Investitsiya ($)",
        calc_rate: "Yillik Foiz (%)",
        calc_years: "Muddat (yil)",
        calc_btn: "Hisoblash",
        filter_title: "Kreditlar",
        chat_welcome: "Salom! Ayollar uchun kreditlar bo‘yicha qanday yordam bera olaman?"
    },
    en: {
        nav_problem: "Problem & Solution",
        nav_team: "Team",
        nav_roadmap: "Roadmap",
        nav_calc: "Calculator",
        hero_subtitle: "First step towards your dreams",
        hero_desc: "The only intelligent platform for women's business and education loans.",
        btn_start: "Get Started",
        btn_learn: "Learn More",
        hero_card_1: "AI Analytics",
        hero_card_2: "Education Loan",
        hero_card_3: "Business Loan",
        problem_title: "Problem & Solution",
        problem_card_title: "Problem",
        problem_card_desc: "Fragmentation of credit information and lack of financial literacy for women.",
        solution_card_title: "Solution",
        solution_card_desc: "Unified AI platform, personal assistant and financial planning tools.",
        team_title: "Our Team",
        why_us_title: "Why Us?",
        roadmap_title: "Development Roadmap",
        tools_title: "Financial Tools",
        calc_title: "Capital Budgeting Calculator",
        calc_invest: "Investment ($)",
        calc_rate: "Annual Rate (%)",
        calc_years: "Duration (years)",
        calc_btn: "Calculate",
        filter_title: "Credits",
        chat_welcome: "Hello! How can I assist you with loans today?"
    }
};

let currentLang = 'uz';

// Language Toggle
const langBtn = document.getElementById('lang-toggle');
langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'uz' ? 'en' : 'uz';
    langBtn.textContent = currentLang.toUpperCase();
    updateLanguage();
});

function updateLanguage() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });
}

// 3D Tilt Effect for Cards
const cards = document.querySelectorAll('.card-3d');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});

// Calculator Logic
function calculateLoan() {
    const invest = parseFloat(document.getElementById('invest').value);
    const rate = parseFloat(document.getElementById('rate').value) / 100;
    const years = parseFloat(document.getElementById('years').value);

    // Simplified NPV calculation (assuming constant returns for demo)
    // Formula: NPV = -Initial + (CashFlow / (1+r)^t)
    // Let's assume CashFlow is 50% of investment per year for demo
    const cashFlow = invest * 0.5;
    let npv = -invest;
    
    for(let t=1; t<=years; t++) {
        npv += cashFlow / Math.pow(1 + rate, t);
    }

    // IRR approximation (just for visual demo, hard to calc exactly without iteration)
    const irr = (cashFlow / invest) * 100; // Very rough approximation

    document.getElementById('npv-val').textContent = '$' + npv.toFixed(0);
    document.getElementById('irr-val').textContent = irr.toFixed(1) + '%';
}

// Credit Filter
const creditData = {
    business: [
        { title: "Ayollar Tadbirkorligi", desc: "Max: $50,000 | 14%" },
        { title: "Start-up Grant", desc: "Max: $10,000 | 0%" }
    ],
    education: [
        { title: "Magistratura Krediti", desc: "Max: $20,000 | 10%" },
        { title: "IT Bootcamp", desc: "Max: $2,000 | 0%" }
    ]
};

function filterCredits(type) {
    const list = document.getElementById('credit-list');
    const btns = document.querySelectorAll('.filter-btn');
    
    btns.forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');

    list.innerHTML = '';
    const data = creditData[type] || [];
    
    data.forEach(item => {
        const div = document.createElement('div');
        div.className = 'credit-item';
        div.innerHTML = `<h4>${item.title}</h4><p>${item.desc}</p>`;
        list.appendChild(div);
    });
}

// Chat Widget
function toggleChat() {
    const win = document.getElementById('chat-window');
    win.classList.toggle('hidden');
}

function sendMessage() {
    const input = document.getElementById('chat-input-field');
    const body = document.getElementById('chat-body');
    const text = input.value.trim();
    
    if(text) {
        // User msg
        const userDiv = document.createElement('div');
        userDiv.className = 'message user';
        userDiv.style.background = 'rgba(124, 58, 237, 0.3)';
        userDiv.style.textAlign = 'right';
        userDiv.textContent = text;
        body.appendChild(userDiv);
        
        input.value = '';

        // Bot response simulation
        setTimeout(() => {
            const botDiv = document.createElement('div');
            botDiv.className = 'message bot';
            botDiv.textContent = currentLang === 'uz' ? "Sizga tez orada javob beraman..." : "I will answer you shortly...";
            body.appendChild(botDiv);
            body.scrollTop = body.scrollHeight;
        }, 1000);
    }
}
