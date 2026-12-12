document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. СИСТЕМА АВТОРИЗАЦИИ
    // ==========================================
    const authContainer = document.getElementById('authContainer');
    const currentUser = JSON.parse(localStorage.getItem('kumoUser'));

    if (authContainer) {
        if (currentUser) {
            authContainer.innerHTML = `
                <div class="user-profile">
                    <div class="user-avatar">${currentUser.email.charAt(0).toUpperCase()}</div>
                    <button class="btn-logout" onclick="logout()">Выйти</button>
                </div>
            `;
        } else {
            authContainer.innerHTML = `<a href="login.html" class="btn-signin">Войти</a>`;
        }
    }

    window.logout = () => {
        localStorage.removeItem('kumoUser');
        window.location.reload();
    };

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (password.length < 4) {
                alert('Пароль должен быть не менее 4 символов!');
                return;
            }

            localStorage.setItem('kumoUser', JSON.stringify({ email: email }));
            alert(`Успешный вход! Добро пожаловать, ${email}`);
            window.location.href = 'index.html';
        });
    }

    // ==========================================
    // 2. ВИДЕОПЛЕЕР (Модальное окно)
    // ==========================================
    // Ссылки на 100% рабочие тестовые видео
    const videos = {
        bunny: "https://www.w3schools.com/html/mov_bbb.mp4",
        jellyfish: "https://test-videos.co.uk/vids/jellyfish/mp4/h264/360/Jellyfish_360_10s_1MB.mp4"
    };

    const modalHTML = `
        <div id="videoModal" class="modal">
            <div class="modal-content">
                <div class="video-header">
                    <span id="videoTitle">Воспроизведение...</span>
                    <button class="close-modal" onclick="closeVideo()">×</button>
                </div>
                <video id="mainVideo" controls playsinline>
                    <source src="" type="video/mp4">
                    Ваш браузер не поддерживает видео.
                </video>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Функция открытия видео
    window.openVideo = (videoUrl, title) => {
        const modal = document.getElementById('videoModal');
        const video = document.getElementById('mainVideo');
        const videoTitle = document.getElementById('videoTitle');
        
        if (title) videoTitle.textContent = title;
        // Используем ссылку из параметра или дефолтную, если вдруг ссылка битая
        video.src = videoUrl || videos.bunny;
        
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        video.play().catch(e => console.log("Автовоспроизведение заблокировано. Нажмите Play."));
    };

    // Функция закрытия
    window.closeVideo = () => {
        const modal = document.getElementById('videoModal');
        const video = document.getElementById('mainVideo');
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        video.pause();
        video.currentTime = 0;
    };

    // Закрытие по клику вне окна
    document.getElementById('videoModal').addEventListener('click', (e) => {
        if (e.target.id === 'videoModal') closeVideo();
    });

    // ==========================================
    // 3. ПОИСК В КАТАЛОГЕ
    // ==========================================
    const searchInput = document.getElementById('catalogSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.featured-card');

            cards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const genre = card.querySelector('.card-tag').textContent.toLowerCase();
                
                if (title.includes(query) || genre.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
});