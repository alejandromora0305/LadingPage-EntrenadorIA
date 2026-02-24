console.log("JS CARGADO CORRECTAMENTE");

document.addEventListener('DOMContentLoaded', function () {

    // guarda variables para manipularlos mas facil.
    const form = document.getElementById('signup-form');
    const successMessage = document.getElementById('success-message');
    const errorDiv = document.getElementById('form-error');
    const sportSelect = document.getElementById('sport');
    const nameInput = document.getElementById('name');

    // funciones de error
    function showError(message) {
        if (!errorDiv) return;

        errorDiv.textContent = message;
        errorDiv.classList.remove('hidden');
        errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function hideError() {
        if (!errorDiv) return;

        errorDiv.textContent = '';
        errorDiv.classList.add('hidden');
    }

    // VALIDACIONES
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //se asegura que no tenga espacios y tenga @
        return emailRegex.test(email);
    }

    function tieneNumeros(texto) {
        return /[0-9]/.test(texto); //detecta si hay numeros
    }

    function emailYaRegistrado(email) {
        let registrations = JSON.parse(localStorage.getItem('trainAI_registrations') || '[]');
        return registrations.some(reg => reg.email === email);
    }

    // guarda los datos en el almacenamiento local
    function saveToLocalStorage(userData) {
        let registrations = JSON.parse(localStorage.getItem('trainAI_registrations') || '[]');

        registrations.push({
            ...userData,
            date: new Date().toISOString()
        });

        localStorage.setItem('trainAI_registrations', JSON.stringify(registrations));
    }

    // deporte seleccionado
    if (sportSelect) {
        const lastSport = localStorage.getItem('trainAI_lastSport');
        if (lastSport) {
            sportSelect.value = lastSport;
        }

        sportSelect.addEventListener('change', function () {
            localStorage.setItem('trainAI_lastSport', this.value);
        });
    }

    // validacion del nombre
    if (nameInput) {
        nameInput.addEventListener('input', function () {

            const maxLength = 50; //maximo 50 caracteres para el nombre
            const remaining = maxLength - this.value.length; // caracteres restantes

            if (tieneNumeros(this.value)) {
                this.style.borderColor = '#dc3545';
                this.style.backgroundColor = 'rgba(220, 53, 69, 0.1)'; //si tiene numeros, borde rojo y fondo rojo claro
            } else {
                this.style.borderColor = '';
                this.style.backgroundColor = '';
            }

            let counter = document.getElementById('name-counter');

            if (!counter) {
                counter = document.createElement('small');
                counter.id = 'name-counter';
                this.parentNode.appendChild(counter);
            }

            if (remaining <= 10) {
                counter.textContent = `${remaining} caracteres restantes`;
                counter.style.color = remaining < 0 ? '#dc3545' : '#ffc107';
            } else {
                counter.textContent = '';
            }
        });
    }

//manejo del formulario
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            hideError();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const sport = sportSelect ? sportSelect.value : '';
            const submitBtn = form.querySelector('button[type="submit"]');

            if (!name || !email || !sport) {
                showError('Completa todos los campos');
                return;
            }

            if (tieneNumeros(name)) {
                showError('El nombre no puede contener números');
                return;
            } 

            if (!isValidEmail(email)) {
                showError('Email inválido');
                return;
            }

            if (emailYaRegistrado(email)) {
                showError('Este email ya está registrado');
                return;
            }

            // Estado de carga
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Procesando...';
            }

            setTimeout(() => {
                saveToLocalStorage({ name, email, sport });

                form.style.display = 'none';

                if (successMessage) {
                    successMessage.classList.remove('hidden');
                }

            }, 1000);
        });
    }

    // BOTON CTA SCROLL 
    const ctaButton = document.getElementById('cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function () {
            const formSection = document.getElementById('form-section');
            if (formSection) {
                formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });// si presionan el boton, al hacer click se desplaza suavemente a la seccion del formulario
    }

});