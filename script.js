

const dialog = document.querySelector('#registration-dialog');
const openButton = document.querySelector('#open-dialog');
const heroButton = document.querySelector('#hero-register');
const closeButton = document.querySelector('#close-dialog');

const form = document.querySelector('#registration-form');
const passwordInput = document.querySelector('#password');
const togglePasswordButton = document.querySelector('#toggle-password');


const fields = [
    {
        input: document.querySelector('#name'),
        error: document.querySelector('#name-error')
    },
    {
        input: document.querySelector('#email'),
        error: document.querySelector('#email-error')
    },
    {
        input: passwordInput,
        error: document.querySelector('#password-error')
    }
];


function openDialog() {
    dialog.showModal();
}

openButton.addEventListener('click', openDialog);
heroButton.addEventListener('click', openDialog);


closeButton.addEventListener('click', () => {
    dialog.close();
});


dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
        dialog.close();
    }
});


function getErrorMessage(input) {
    const validity = input.validity;

    if (validity.valueMissing) {
        return 'Это поле обязательно для заполнения.';
    }

    if (validity.typeMismatch) {
        return 'Введите корректный адрес электронной почты.';
    }

    if (validity.tooShort) {
        return `Минимальная длина — ${input.minLength} символов.`;
    }

    if (validity.tooLong) {
        return `Максимальная длина — ${input.maxLength} символов.`;
    }

    if (validity.rangeUnderflow) {
        return `Минимальное значение — ${input.min}.`;
    }

    if (validity.rangeOverflow) {
        return `Максимальное значение — ${input.max}.`;
    }

    if (validity.patternMismatch) {
        return 'Значение не соответствует установленному формату.';
    }

    return 'Проверьте правильность введённых данных.';
}


function validateField(input, errorElement) {
    if (input.validity.valid) {
        input.removeAttribute('aria-invalid');
        errorElement.textContent = '';
        errorElement.hidden = true;

        return true;
    }

    input.setAttribute('aria-invalid', 'true');
    errorElement.textContent = getErrorMessage(input);
    errorElement.hidden = false;

    return false;
}


fields.forEach(({ input, error }) => {
    input.addEventListener('blur', () => {
        validateField(input, error);
    });

    
    input.addEventListener('input', () => {
        if (input.hasAttribute('aria-invalid')) {
            validateField(input, error);
        }
    });
});


form.addEventListener('submit', (event) => {
    
    event.preventDefault();

    let firstInvalidField = null;

    
    fields.forEach(({ input, error }) => {
        const isValid = validateField(input, error);

        if (!isValid && !firstInvalidField) {
            firstInvalidField = input;
        }
    });

    
    if (firstInvalidField) {
        firstInvalidField.focus();
        return;
    }

    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    console.log('Данные формы:', data);

    
    dialog.close();
    form.reset();

    
    fields.forEach(({ input, error }) => {
        input.removeAttribute('aria-invalid');
        error.textContent = '';
        error.hidden = true;
    });
});


function hidePassword() {
    passwordInput.type = 'password';
    togglePasswordButton.textContent = 'Показать';
    togglePasswordButton.setAttribute('aria-label', 'Показать пароль');
}

togglePasswordButton.addEventListener('pointerdown', (event) => {
    event.preventDefault();

    passwordInput.type = 'text';
    togglePasswordButton.textContent = 'Скрыть';
    togglePasswordButton.setAttribute('aria-label', 'Скрыть пароль');
});

togglePasswordButton.addEventListener('pointerup', hidePassword);
togglePasswordButton.addEventListener('pointerleave', hidePassword);
togglePasswordButton.addEventListener('pointercancel', hidePassword);
togglePasswordButton.addEventListener('lostpointercapture', hidePassword);
