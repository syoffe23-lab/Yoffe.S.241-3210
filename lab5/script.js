const apiUrl = 'http://95.163.242.125';

const themeButton = document.querySelector('#theme-button');

const toast = document.querySelector('#toast');
const toastMessage = document.querySelector('#toast-message');
const toastClose = document.querySelector('#toast-close');

const gallery = document.querySelector('#gallery');
const loader = document.querySelector('#loader');
const refreshButton = document.querySelector('#refresh-button');

const temperatureForm = document.querySelector('#temperature-form');
const roomInput = document.querySelector('#room');
const temperatureInput = document.querySelector('#temperature');
const submitButton = document.querySelector('#submit-button');

function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');

    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function showToast(message, type) {
    toast.classList.remove('success', 'error');
    toast.classList.add(type, 'visible');
    toastMessage.textContent = message;
}

function hideToast() {
    toast.classList.remove('visible');
}

function renderGallery(images) {
    gallery.replaceChildren();

    if (images.length === 0) {
        gallery.textContent = 'Изображения не найдены';
        return;
    }

    for (const image of images) {
        const figure = document.createElement('figure');
        figure.classList.add('gallery-item');

        const img = document.createElement('img');
        img.src = image.url;
        img.alt = image.alt;

        const caption = document.createElement('figcaption');
        caption.textContent = image.description;

        figure.append(img, caption);
        gallery.append(figure);
    }
}

async function loadGallery() {
    loader.hidden = false;
    refreshButton.disabled = true;
    gallery.replaceChildren();

    try {
        for (let attempt = 0; attempt < 4; attempt++) {
            try {
                const response = await fetch(`${apiUrl}/images`);

                if (!response.ok) {
                    throw new Error(`Ошибка HTTP: ${response.status}`);
                }

                const images = await response.json();

                renderGallery(images);
                return;
            } catch (error) {
                if (attempt === 3) {
                    throw error;
                }

                await new Promise(resolve => setTimeout(resolve, 1000));
            }
        }
    } catch {
        gallery.textContent = 'Не удалось загрузить изображения';
        showToast('Ошибка загрузки галереи', 'error');
    } finally {
        loader.hidden = true;
        refreshButton.disabled = false;
    }
}

async function sendTemperature(event) {
    event.preventDefault();

    if (submitButton.disabled) {
        return;
    }

    submitButton.disabled = true;

    const data = {
        class: roomInput.value,
        temp: Number(temperatureInput.value)
    };

    try {
        const response = await fetch(`${apiUrl}/temp`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        showToast(result.message, 'success');
        temperatureForm.reset();
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        submitButton.disabled = false;
    }
}

themeButton.addEventListener('click', toggleTheme);
toastClose.addEventListener('click', hideToast);
refreshButton.addEventListener('click', loadGallery);
temperatureForm.addEventListener('submit', sendTemperature);

loadGallery();