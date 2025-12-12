// Ждем полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================
    // УПРАВЛЕНИЕ ТИТУЛЬНЫМ ЛИСТОМ
    // ========================
    
    const titlePage = document.getElementById('title-page');
    const mainContent = document.getElementById('mainContent');
    const startBtn = document.getElementById('startReadingBtn');
    
    // Изначально показываем только титульный лист
    if (titlePage && mainContent) {
        titlePage.style.display = 'block';
        mainContent.style.display = 'none';
    }
    
    // Обработчик кнопки "Начать чтение"
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            // Звук перелистывания страницы
            try {
                const pageSound = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAZGF0YQQ=');
                pageSound.volume = 0.3;
                pageSound.play();
            } catch (e) {
                console.log("Звук перелистывания не поддерживается");
            }
            
            // Анимация перелистывания титульного листа
            if (titlePage) {
                titlePage.style.animation = 'pageTurn 0.8s ease forwards';
                titlePage.style.transformOrigin = 'left center';
                titlePage.style.perspective = '1000px';
            }
            
            // Показываем основной контент с задержкой
            setTimeout(() => {
                if (titlePage) {
                    titlePage.style.display = 'none';
                }
                
                if (mainContent) {
                    mainContent.style.display = 'block';
                    mainContent.style.animation = 'pageAppear 0.8s ease forwards';
                    mainContent.style.transformOrigin = 'right center';
                    mainContent.style.perspective = '1000px';
                    
                    // Прокрутка к началу контента
                    mainContent.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 400);
            
            // Обновляем URL для возможности вернуться
            history.pushState({ page: 'main' }, '', '#main');
        });
    }
    
    // Обработка кнопки "Назад" браузера
    window.addEventListener('popstate', function(event) {
        if (event.state && event.state.page === 'main') {
            if (titlePage && mainContent) {
                titlePage.style.display = 'none';
                mainContent.style.display = 'block';
            }
        } else {
            if (titlePage && mainContent) {
                titlePage.style.display = 'block';
                mainContent.style.display = 'none';
            }
        }
    });
    
    // ========================
    // МОДАЛЬНОЕ ОКНО ДЛЯ ИЗОБРАЖЕНИЙ (ИСПРАВЛЕННАЯ ВЕРСИЯ)
    // ========================
    
    // Получаем элементы модального окна
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    const captionText = document.getElementById('caption');
    const closeBtn = document.querySelector('.close');
    
    // Проверяем, что элементы существуют
    if (!modal || !modalImg || !captionText || !closeBtn) {
        console.error("Не найдены элементы модального окна!");
        return;
    }
    
    // Функция открытия модального окна
    function openModal(imageSrc, imageAlt) {
        modalImg.src = imageSrc;
        captionText.textContent = imageAlt;
        modal.style.display = 'block';
        
        // Сбрасываем стили для анимации
        modalImg.style.opacity = '0';
        modalImg.style.transform = 'scale(0.9)';
        
        // Анимация появления
        setTimeout(() => {
            modalImg.style.opacity = '1';
            modalImg.style.transform = 'scale(1)';
            modalImg.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        }, 10);
    }
    
    // Закрытие модального окна
    function closeModal() {
        modal.style.display = 'none';
    }
    
    // Обработчик закрытия по крестику
    closeBtn.addEventListener('click', closeModal);
    
    // Закрытие по клику вне изображения
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Закрытие по клавише ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
    
    // ========================
    // ОБРАБОТЧИКИ ДЛЯ ВСЕХ КНОПОК УВЕЛИЧЕНИЯ
    // ========================
    
    // 1. Кнопка "Увеличить изображение" под главной картиной
    const zoomBtn = document.getElementById('zoomBtn');
    if (zoomBtn) {
        zoomBtn.addEventListener('click', function() {
            const mainPainting = document.getElementById('main-painting');
            if (mainPainting) {
                openModal(mainPainting.src, mainPainting.alt);
            }
        });
    }
    
    // 2. Клик по самой главной картине
    const mainPainting = document.getElementById('main-painting');
    if (mainPainting) {
        mainPainting.addEventListener('click', function() {
            openModal(this.src, this.alt);
        });
    }
    
    // 3. Все кнопки в галерее (с data-атрибутами)
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const imageSrc = this.getAttribute('data-src');
            const imageAlt = this.getAttribute('data-alt');
            if (imageSrc) {
                openModal(imageSrc, imageAlt);
            }
        });
    });
    
    // ========================
    // ДОПОЛНИТЕЛЬНЫЕ ЭФФЕКТЫ
    // ========================
    
    // Эффект при наведении на информационные блоки
    const infoBlocks = document.querySelectorAll('.info-block');
    infoBlocks.forEach(block => {
        block.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        block.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // Анимация появления элементов титульного листа
    const titleElements = document.querySelectorAll('.title-header, .title-body, .title-footer');
    titleElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100 + index * 200);
    });
    
    // Винтажный эффект для карточек при наведении
    const cards = document.querySelectorAll('.section-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = 
                '0 12px 35px rgba(139, 69, 19, 0.25), ' +
                'inset 0 0 0 1px rgba(255, 253, 248, 0.9), ' +
                'inset 0 0 50px rgba(255, 248, 220, 0.8)';
            this.style.transform = 'translateY(-8px) scale(1.005)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = 
                '0 4px 20px rgba(139, 69, 19, 0.1), ' +
                'inset 0 0 0 1px rgba(255, 253, 248, 0.8), ' +
                'inset 0 0 30px rgba(255, 248, 220, 0.5)';
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Плавная прокрутка к разделам
    const sectionHeaders = document.querySelectorAll('h2');
    sectionHeaders.forEach(header => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', function() {
            const section = this.closest('section');
            if (section) {
                section.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Динамическое обновление года в футере
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.copyright');
    if (yearElement) {
        yearElement.textContent = yearElement.textContent.replace('2025', currentYear);
    }
    
    // Анимация появления элементов при прокрутке
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Применяем анимацию к карточкам
    const sectionCards = document.querySelectorAll('.section-card');
    sectionCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(card);
    });
    
    // Консольное приветствие
    console.log('%c✧ Доклад о картине "Золотая осень" Исаака Левитана ✧', 
        'color: #DAA520; font-size: 16px; font-family: "Courier New"; font-weight: bold;');
    console.log('Все изображения и кнопки должны работать корректно!');
});