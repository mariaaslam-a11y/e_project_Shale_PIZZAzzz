document.addEventListener('DOMContentLoaded', () => {
    const starRating = document.getElementById('starRating');
    const ratingInput = document.getElementById('ratingValue');
    const errorMsg = document.getElementById('errorMsg');
    const successMsg = document.getElementById('successMsg');
    const form = document.getElementById('feedbackForm');

    let currentRating = 0;

    // Star interaction
    starRating.addEventListener('click', (e) => {
        if (e.target.classList.contains('star')) {
            currentRating = parseInt(e.target.dataset.value);
            ratingInput.value = currentRating;
            updateStars(currentRating);
        }
    });

    starRating.addEventListener('mouseover', (e) => {
        if (e.target.classList.contains('star')) {
            const hoverValue = parseInt(e.target.dataset.value);
            updateStars(hoverValue, true);
        }
    });

    starRating.addEventListener('mouseout', () => {
        updateStars(currentRating);
    });

    function updateStars(value, isHover = false) {
        const stars = starRating.querySelectorAll('.star');
        stars.forEach(star => {
            star.classList.remove('selected', 'hover');
            const starValue = parseInt(star.dataset.value);
            if (starValue <= value) {
                star.classList.add(isHover ? 'hover' : 'selected');
            }
        });
    }

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        errorMsg.textContent = '';
        successMsg.textContent = '';

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const rec = document.querySelector('input[name="rec"]:checked');
        const feedback = document.getElementById('feedback').value.trim();

        if (!name || !email || !rec || !feedback || currentRating === 0) {
            errorMsg.textContent = 'Please fill in all required fields and rate us!';
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errorMsg.textContent = 'Please enter a valid email address.';
            return;
        }

        // Show success with style
        successMsg.textContent = 'Thank you for your feedback! 🍕✨';
        form.reset();
        currentRating = 0;
        ratingInput.value = '';
        updateStars(0);

        // Optional: Add a small "confetti" emoji burst after 1s
        setTimeout(() => {
            successMsg.innerHTML += ' 🎉';
        }, 1000);
    });
});