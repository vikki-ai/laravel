document.addEventListener('DOMContentLoaded', function () {
    const bookingButton = document.getElementById('booking-button');

    if (bookingButton) {
        bookingButton.addEventListener('click', function () {
            alert('Для бронирования необходимо авторизоваться');
        });
    }

    document.querySelectorAll('.details-button').forEach(function (button) {
        button.addEventListener('click', function () {
            alert(button.dataset.space);
        });
    });

    document.querySelectorAll('form').forEach(function (form) {
        form.addEventListener('submit', function () {
            const submitButton = form.querySelector('button[type="submit"]');

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.dataset.label = submitButton.textContent;
                submitButton.textContent = 'Отправка...';
            }
        });
    });
});
