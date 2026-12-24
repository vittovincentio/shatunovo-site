// Бургер-меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

if (burger) {
    burger.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}

// Отправка формы на почту через FormSubmit
const form = document.getElementById('feedbackForm');
const status = document.getElementById('formStatus');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Останавливаем обычную перезагрузку страницы

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            status.textContent = 'Пожалуйста, заполните все поля.';
            status.style.color = '#dc2626';
            return;
        }

        status.textContent = 'Отправка сообщения...';
        status.style.color = '#1e3a5f';

        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                status.textContent = 'Спасибо! Ваше обращение успешно отправлено.';
                status.style.color = '#16a34a';
                form.reset();
            } else {
                status.textContent = 'Ошибка при отправке. Попробуйте позже.';
                status.style.color = '#dc2626';
            }
        } catch (error) {
            status.textContent = 'Ошибка сети. Проверьте подключение к интернету.';
            status.style.color = '#dc2626';
        }
    });
}