const credentials = {
    user: 'bbzinha',
    password: '0604'
};

const compliments = [
    'Você ilumina meus dias como ninguém.',
    'Seu sorriso é meu lugar favorito.',
    'Cada momento ao seu lado é mágico.',
    'Eu te amo mais do que palavras podem dizer.',
    'Você é meu sonho que se tornou realidade.'
];

const letterLines = [
    'Meu amor,',
    'Hoje eu queria te dar mais do que flores ou presentes: queria te dar uma parte do meu coração em forma de palavras. Cada momento ao seu lado fez meu mundo virar uma constelação particular, e eu não canso de lembrar de cada sorriso, cada abraço, cada conversa que tivemos até aqui.',
    'Você é a pessoa que me entende mesmo quando eu não consigo explicar. Você me faz rir nos dias complicados e me inspira a ser melhor, com calma, paciência e colo nos momentos certos. Eu amo o jeito como seus olhos brilham quando você fala das coisas que ama, e eu amo ainda mais o jeito como você cuida de mim sem nem pedir nada em troca.',
    'Sabe quando a gente fica junto e tudo parece ficar mais leve? É exatamente assim que eu me sinto. O seu abraço é o meu lugar seguro, e o seu carinho é o que me faz querer construir um futuro cheio de planos, viagens, jantares, risadas e dias tranquilos ao seu lado. Eu desejo que a gente continue escrevendo nossa história com respeito, cumplicidade e muito amor.',
    'Hoje, neste cantinho especial, quis deixar algo que você possa ler sempre que quiser lembrar do quanto você é incrível. Você merece todas as palavras doces, todos os gestos gentis e todos os sonhos que cabem no meu peito. Obrigado por ser minha inspiração, meu aconchego, meu par. Eu te amo mais a cada segundo, e sinto que ainda temos tantas coisas lindas para viver juntos. ❤️'
];

// Cartas exibidas na seção 'Cartas'
const cartas = [
    { title: 'Carta de Amor', body: `<p>Meu amor,<br>Esta carta é para te lembrar do quanto você é especial. Obrigado por cada momento.</p>` },
    { title: 'Saudades', body: `<p>Quando não estamos juntos, conto os minutos. Você é meu lar.</p>` },
    { title: 'Planos', body: `<p>Quero viajar contigo, fazer jantares e construir memórias eternas.</p>` },
    { title: 'Agradecimento', body: `<p>Obrigada por ser paciente, gentil e por me fazer sorrir todos os dias.</p>` },
    { title: 'Promessa', body: `<p>Prometo cuidar de você, rir com você e estar ao seu lado sempre.</p>` },
    { title: 'Surpresa', body: `<p>Abra esta carta e saiba que um presente te espera em breve... 💝</p>` }
];

function entrar() {
    const usuarioDigitado = document.getElementById('username').value.trim();
    const senhaDigitada = document.getElementById('password').value.trim();
    const errorMsg = document.getElementById('error-msg');

    if (usuarioDigitado === credentials.user && senhaDigitada === credentials.password) {
        document.getElementById('login-screen').classList.add('hidden');
        const mainApp = document.getElementById('main-app');
        mainApp.classList.remove('hidden');
        mainApp.classList.add('visible');
        document.getElementById('overlay').classList.add('hidden');

        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
        errorMsg.innerText = '';
        showToast('Seja bem-vinda, meu amor! 💖');
        mostrarSecao('inicio');
    } else {
        errorMsg.innerText = 'Usuário ou senha incorretos. Tente de novo! ❤️';
    }
}

function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');

    const isOpen = sidebar.classList.contains('open');
    if (isOpen) {
        sidebar.classList.remove('open');
        overlay.classList.add('hidden');
    } else {
        sidebar.classList.add('open');
        overlay.classList.remove('hidden');
    }
}

function mostrarSecao(idSecao) {
    document.querySelectorAll('.content-section').forEach(secao => {
        secao.classList.add('hidden');
        secao.classList.remove('active');
    });

    const secaoAtiva = document.getElementById(idSecao);
    if (!secaoAtiva) return;

    secaoAtiva.classList.remove('hidden');
    secaoAtiva.classList.add('active');
    animateSection(secaoAtiva);

    if (idSecao === 'mensagem') {
        revealLetter();
    }
}

function animateSection(secao) {
    secao.style.opacity = '0';
    secao.style.transform = 'translateY(18px)';
    requestAnimationFrame(() => {
        secao.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        secao.style.opacity = '1';
        secao.style.transform = 'translateY(0)';
    });
    setTimeout(() => {
        secao.style.transition = '';
    }, 420);
}

function sair() {
    const mainApp = document.getElementById('main-app');
    mainApp.classList.remove('visible');
    setTimeout(() => {
        mainApp.classList.add('hidden');
    }, 300);
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('overlay').classList.add('hidden');
    document.getElementById('gift-text').classList.add('hidden');
    document.getElementById('gift-text').innerText = 'Você é minha alegria diária. Te amo além das palavras. 💖';
    document.querySelector('.gift-box').classList.remove('open');
    mostrarSecao('inicio');
}

function showCompliment() {
    const randomIndex = Math.floor(Math.random() * compliments.length);
    showToast(compliments[randomIndex]);
    spawnFloatingHeart();
    spawnFloatingHeart();
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('visible');

    clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('visible');
    }, 3200);
}

function spawnFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    const startX = Math.random() * window.innerWidth * 0.8 + window.innerWidth * 0.1;
    const startY = window.innerHeight - 60;
    const size = Math.random() * 14 + 14;

    heart.style.left = `${startX}px`;
    heart.style.top = `${startY}px`;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.opacity = `${0.7 + Math.random() * 0.3}`;

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4200);
}

function openPreview(imgElement) {
    const modal = document.getElementById('preview-modal');
    const previewImg = document.getElementById('preview-img');
    const caption = document.getElementById('preview-caption');

    previewImg.src = imgElement.src;
    previewImg.alt = imgElement.alt;
    caption.textContent = imgElement.alt;

    modal.classList.remove('hidden');
}

function closePreview(event) {
    if (event && typeof event.stopPropagation === 'function') {
        event.stopPropagation();
    }

    const modal = document.getElementById('preview-modal');
    const target = event && event.target;
    if (target && (target.id === 'preview-modal' || target.classList.contains('modal-close'))) {
        modal.classList.add('hidden');
    }
}

function openLetter(index) {
    const letter = cartas[index];
    if (!letter) return;
    const modal = document.getElementById('letter-modal');
    const title = document.getElementById('letter-modal-title');
    const body = document.getElementById('letter-modal-body');

    title.textContent = letter.title;
    body.innerHTML = letter.body;
    modal.classList.remove('hidden');
}

function closeLetter(event) {
    if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
    const modal = document.getElementById('letter-modal');
    const target = event && event.target;
    if (target && (target.id === 'letter-modal' || target.classList.contains('modal-close'))) {
        modal.classList.add('hidden');
    }
}

function revealLetter() {
    const lineElements = [
        document.getElementById('letter-line-1'),
        document.getElementById('letter-line-2'),
        document.getElementById('letter-line-3')
    ];

    lineElements.forEach(line => line.textContent = '');

    let lineIndex = 0;
    let charIndex = 0;

    function typeNext() {
        const currentLine = lineElements[lineIndex];
        if (!currentLine) return;

        currentLine.textContent += letterLines[lineIndex].charAt(charIndex);
        charIndex += 1;

        if (charIndex < letterLines[lineIndex].length) {
            setTimeout(typeNext, 40);
        } else {
            lineIndex += 1;
            charIndex = 0;
            if (lineIndex < letterLines.length) {
                setTimeout(typeNext, 250);
            }
        }
    }

    typeNext();
}

function toggleGift() {
    const giftBox = document.querySelector('.gift-box');
    const giftText = document.getElementById('gift-text');
    const isOpen = giftBox.classList.toggle('open');

    giftText.classList.toggle('hidden', !isOpen);
    if (isOpen) {
        giftText.textContent = 'Você é minha alegria diária. Te amo além das palavras. 💖';
        showToast('Abra a surpresa e sinta todo meu amor! 🎁');
    }
}

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !document.getElementById('login-screen').classList.contains('hidden')) {
            entrar();
        }

        if (event.key === 'Escape') {
            closePreview({ target: document.getElementById('preview-modal') });
            closeLetter({ target: document.getElementById('letter-modal') });
            const sidebar = document.getElementById('sidebar');
            if (sidebar.classList.contains('open')) {
                toggleMenu();
            }
        }
    });
}

function initApp() {
    setupKeyboardShortcuts();
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    // Placeholder SVG (pink card) used when an image fails to load
    const svgPlaceholder = encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='800' viewBox='0 0 320 400'>` +
        `<rect rx='16' width='100%' height='100%' fill='%23ffdfe8'/>` +
        `<text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23623' font-size='18'>Foto indisponível</text>` +
        `</svg>`
    );
    const placeholderSrc = `data:image/svg+xml;utf8,${svgPlaceholder}`;

    galleryImages.forEach(img => {
        img.addEventListener('click', () => openPreview(img));
        img.addEventListener('error', () => {
            img.src = placeholderSrc;
            img.classList.add('img-missing');
        });
        // If image already failed to load before listeners attached
        if (img.complete && img.naturalWidth === 0) {
            img.src = placeholderSrc;
            img.classList.add('img-missing');
        }
    });
    setInterval(spawnFloatingHeart, 1900);
}



// Helper to compute difference in Y/M/D/H/M/S between two dates
function diffDetailed(fromDate, toDate) {
    let start = new Date(fromDate);
    let end = new Date(toDate);

    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();
    let hours = end.getHours() - start.getHours();
    let minutes = end.getMinutes() - start.getMinutes();
    let seconds = end.getSeconds() - start.getSeconds();

    if (seconds < 0) { seconds += 60; minutes -= 1; }
    if (minutes < 0) { minutes += 60; hours -= 1; }
    if (hours < 0) { hours += 24; days -= 1; }

    if (days < 0) {
        // borrow from previous month
        const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
        days += prevMonth;
        months -= 1;
    }
    if (months < 0) { months += 12; years -= 1; }

    return { years, months, days, hours, minutes, seconds };
}

function formatSegment(value) {
    return String(value).padStart(2, '0');
}

function renderGrid(targetId, segs) {
    const container = document.getElementById(targetId);
    if (!container) return;
    container.innerHTML = '';
    const order = ['years','months','days','hours','minutes','seconds'];
    const labels = { years: 'anos', months: 'meses', days: 'dias', hours: 'h', minutes: 'min', seconds: 's' };
    order.forEach(key => {
        const v = segs[key] ?? 0;
        const seg = document.createElement('div');
        seg.className = 'time-seg' + (key === 'seconds' ? ' seconds' : '');
        seg.innerHTML = `<div class="num">${formatSegment(v)}</div><span class="lbl">${labels[key]}</span>`;
        container.appendChild(seg);
    });
}

function updateLargeCountdown() {
    const start = new Date(2025, 3, 6, 0, 0, 0);
    const now = new Date();
    // elapsed time since start
    const elapsed = diffDetailed(start, now);
    renderGrid('elapsed-grid', elapsed);

    // next anniversary (next occurrence of April 6)
    let year = now.getFullYear();
    const annivThisYear = new Date(year, 3, 6, 0, 0, 0);
    let nextAnniv = annivThisYear;
    if (now >= annivThisYear) {
        nextAnniv = new Date(year + 1, 3, 6, 0, 0, 0);
    }
    const until = diffDetailed(now, nextAnniv);
    renderGrid('next-grid', until);
}

// kick off large countdown updates
window.addEventListener('load', () => {
    updateLargeCountdown();
    setInterval(updateLargeCountdown, 1000);
});

window.addEventListener('load', initApp);
