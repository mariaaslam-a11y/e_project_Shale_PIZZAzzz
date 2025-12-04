const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const successMsg = document.querySelector('.success-msg');

// Form submit event
form.addEventListener('submit', function(e){
    e.preventDefault();

    // Reset errors
    const formGroups = form.querySelectorAll('.form-group');
    formGroups.forEach(group => {
        group.classList.remove('error');
        group.querySelector('small').style.visibility = 'hidden';
    });

    let valid = true;

    // Name validation
    const nameVal = nameInput.value.trim();
    if(nameVal === "") {
        setError(nameInput, "Name cannot be empty");
        valid = false;
    } else if(!/^[a-zA-Z\s]{2,}$/.test(nameVal)) {
        setError(nameInput, "Name must be at least 2 letters and alphabets only");
        valid = false;
    }

    // Email validation
    const emailVal = emailInput.value.trim();
    if(emailVal === "") {
        setError(emailInput, "Email cannot be empty");
        valid = false;
    } else if(!isValidEmail(emailVal)) {
        setError(emailInput, "Email is not valid");
        valid = false;
    }

    // Subject validation
    const subjectVal = subjectInput.value.trim();
    if(subjectVal === "") {
        setError(subjectInput, "Subject cannot be empty");
        valid = false;
    } else if(subjectVal.length < 5) {
        setError(subjectInput, "Subject must be at least 5 characters");
        valid = false;
    }

    // Message validation
    const messageVal = messageInput.value.trim();
    if(messageVal === "") {
        setError(messageInput, "Message cannot be empty");
        valid = false;
    } else if(messageVal.length < 10) {
        setError(messageInput, "Message must be at least 10 characters");
        valid = false;
    }

    if(valid){
        showSuccess(`✅ Thank you, ${nameVal}! Your message has been sent successfully.`);
        form.reset();
    }
});

// Show error
function setError(input, message){
    const formGroup = input.parentElement;
    formGroup.classList.add('error');
    const small = formGroup.querySelector('small');
    small.textContent = message;
    small.style.visibility = 'visible';
    input.focus();
}

// Validate email
function isValidEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Show success
function showSuccess(message){
    successMsg.textContent = message;
    successMsg.style.display = 'block';
    successMsg.style.opacity = '1';
    successMsg.style.transition = 'opacity 0.5s';

    setTimeout(() => {
        successMsg.style.opacity = '0';
        setTimeout(() => successMsg.style.display = 'none', 500);
    }, 5000);
}