$(document).ready(function() {
    console.log("jQuery подключен! Задание 2: Работа с событиями и формами");
    
    // Переменные для элементов
    const $nameInput = $('#nameInput');
    const $passwordInput = $('#passwordInput');
    const $nameError = $('#nameError');
    const $passwordError = $('#passwordError');
    const $submitBtn = $('#submitBtn');
    const $greetingResult = $('#greetingResult');
    const $greetingText = $('#greetingText');
    const $nameCharCount = $('#nameCharCount');
    const $passwordCharCount = $('#passwordCharCount');
    const $passwordStrength = $('#passwordStrength');
    
    // Флаг валидности формы
    let isFormValid = false;
    
    // 1. Проверка поля "Имя" при потере фокуса (blur)
    $nameInput.on('blur', function() {
        const nameValue = $(this).val().trim();
        
        if (nameValue === '') {
            // Поле пустое - показываем ошибку
            $(this).addClass('error').removeClass('success');
            $nameError.fadeIn(300);
            isFormValid = false;
        } else {
            // Поле заполнено - убираем ошибку
            $(this).removeClass('error').addClass('success');
            $nameError.fadeOut(300);
            validateForm();
        }
    });
    
    // 2. Проверка в реальном времени при вводе в поле "Имя"
    $nameInput.on('input', function() {
        const nameValue = $(this).val();
        
        // Обновляем счетчик символов
        updateCharCount($(this), nameValue.length, 30, $nameCharCount);
        
        // Если пользователь начал вводить текст после ошибки
        if (nameValue.trim() !== '' && $(this).hasClass('error')) {
            $(this).removeClass('error');
            $nameError.fadeOut(300);
        }
    });
    
    // 3. Проверка поля "Пароль" при вводе
    $passwordInput.on('input', function() {
        const passwordValue = $(this).val();
        
        // Обновляем счетчик символов
        updateCharCount($(this), passwordValue.length, 20, $passwordCharCount);
        
        // Проверяем сложность пароля
        checkPasswordStrength(passwordValue);
        
        // Валидация пароля
        if (passwordValue.length < 6 && passwordValue.length > 0) {
            $(this).addClass('error').removeClass('success');
            $passwordError.fadeIn(300);
            isFormValid = false;
        } else if (passwordValue.length >= 6) {
            $(this).removeClass('error').addClass('success');
            $passwordError.fadeOut(300);
            validateForm();
        } else {
            $(this).removeClass('error').removeClass('success');
            $passwordError.fadeOut(300);
            isFormValid = false;
        }
    });
    
    // 4. Обработка нажатия на кнопку "Отправить"
    $submitBtn.click(function() {
        console.log("Нажата кнопка 'Отправить'");
        
        // Принудительно проверяем оба поля
        $nameInput.trigger('blur');
        
        if ($passwordInput.val().length > 0) {
            $passwordInput.trigger('input');
        }
        
        // Если форма валидна
        if (isFormValid) {
            // Получаем значение из поля "Имя"
            const userName = $nameInput.val().trim();
            
            // Формируем приветствие
            const greeting = `Привет, ${userName}!`;
            
            // Выводим приветствие в блок результатов
            $greetingText.text(greeting);
            
            // Показываем блок с результатами с анимацией
            $greetingResult.slideDown(400, function() {
                // Анимация текста приветствия
                $greetingText.hide().fadeIn(800);
                
                // Через 3 секунды можно скрыть результат
                setTimeout(function() {
                    // $greetingResult.slideUp();
                }, 3000);
            });
            
            // Визуальная обратная связь для кнопки
            $(this).html('<span>✓ Отправлено!</span>');
            $(this).css('background', 'linear-gradient(to right, #2ed573, #1dd1a1)');
            
            // Блокируем кнопку на 2 секунды
            $(this).prop('disabled', true);
            setTimeout(() => {
                $(this).prop('disabled', false);
                $(this).text('Отправить форму');
                $(this).css('background', 'linear-gradient(to right, #6a11cb, #2575fc)');
            }, 2000);
            
            console.log(`Приветствие выведено: ${greeting}`);
        } else {
            // Если форма невалидна, добавляем анимацию ошибки
            $(this).css('background', 'linear-gradient(to right, #ff4757, #ff3838)');
            $(this).text('Заполните форму правильно!');
            
            setTimeout(() => {
                $(this).text('Отправить форму');
                $(this).css('background', 'linear-gradient(to right, #6a11cb, #2575fc)');
            }, 1500);
            
            // Показываем все ошибки
            if ($nameInput.val().trim() === '') {
                $nameError.fadeIn(300);
                $nameInput.addClass('error');
            }
            
            if ($passwordInput.val().length < 6 && $passwordInput.val().length > 0) {
                $passwordError.fadeIn(300);
                $passwordInput.addClass('error');
            }
        }
    });
    
    // 5. Вспомогательные функции
    
    // Функция проверки сложности пароля
    function checkPasswordStrength(password) {
        let strength = 0;
        
        // Проверка длины
        if (password.length >= 6) strength += 25;
        if (password.length >= 10) strength += 15;
        
        // Проверка на наличие цифр
        if (/\d/.test(password)) strength += 20;
        
        // Проверка на наличие букв в разных регистрах
        if (/[a-z]/.test(password)) strength += 10;
        if (/[A-Z]/.test(password)) strength += 15;
        
        // Проверка на специальные символы
        if (/[^a-zA-Z0-9]/.test(password)) strength += 15;
        
        // Ограничиваем максимум 100%
        strength = Math.min(strength, 100);
        
        // Обновляем индикатор
        $passwordStrength.css('width', strength + '%');
        
        // Меняем цвет в зависимости от сложности
        if (strength < 40) {
            $passwordStrength.css('background-color', '#ff4757');
        } else if (strength < 70) {
            $passwordStrength.css('background-color', '#ffa502');
        } else {
            $passwordStrength.css('background-color', '#2ed573');
        }
    }
    
    // Функция обновления счетчика символов
    function updateCharCount($input, currentLength, maxLength, $counterElement) {
        $counterElement.text(`${currentLength}/${maxLength} символов`);
        
        // Меняем цвет при приближении к лимиту
        if (currentLength > maxLength * 0.8) {
            $counterElement.css('color', '#ff4757');
        } else if (currentLength > maxLength * 0.6) {
            $counterElement.css('color', '#ffa502');
        } else {
            $counterElement.css('color', '#888');
        }
    }
    
    // Функция валидации всей формы
    function validateForm() {
        const nameValue = $nameInput.val().trim();
        const passwordValue = $passwordInput.val();
        
        // Проверяем оба поля
        const isNameValid = nameValue !== '';
        const isPasswordValid = passwordValue.length >= 6;
        
        // Форма валидна, если оба поля заполнены правильно
        isFormValid = isNameValid && isPasswordValid;
        
        // Активируем/деактивируем кнопку
        $submitBtn.prop('disabled', !isFormValid);
        
        return isFormValid;
    }
    
    // 6. Дополнительные обработчики событий для UX
    
    // Обработка нажатия Enter в поле ввода
    $nameInput.on('keypress', function(e) {
        if (e.which === 13) { // Enter
            $passwordInput.focus();
            e.preventDefault();
        }
    });
    
    $passwordInput.on('keypress', function(e) {
        if (e.which === 13 && isFormValid) { // Enter и форма валидна
            $submitBtn.click();
            e.preventDefault();
        }
    });
    
    // Сброс ошибки при фокусе на поле
    $nameInput.on('focus', function() {
        $nameError.fadeOut(200);
    });
    
    $passwordInput.on('focus', function() {
        $passwordError.fadeOut(200);
    });
    
    // Инициализация при загрузке
    console.log("Форма готова к работе. Ожидание ввода данных...");
    
    // Показываем начальные значения счетчиков
    updateCharCount($nameInput, 0, 30, $nameCharCount);
    updateCharCount($passwordInput, 0, 20, $passwordCharCount);
});