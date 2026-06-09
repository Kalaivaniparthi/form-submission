// GEt the Dom elements
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const successMessage = document.getElementById('successMessage');

// Get input fields
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

// Get error spans
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');

// Validation functions
function validateName(name) {
    if (!name || name.trim().length === 0) {
        return 'Name is required';
    }
    if (name.trim().length < 2) {
        return 'Name must be at least 2 characters';
    }
    return null;
}

function validateEmail(email) {
    if (!email || email.trim().length === 0) {
        return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return 'Please enter a valid email address (e.g., name@domain.com)';
    }
    return null;
}

function validateMessage(message) {
    if (!message || message.trim().length === 0) {
        return 'Message is required';
    }
    if (message.trim().length < 5) {
        return 'Message must be at least 5 characters';
    }
    return null;
}

// Real-time validation
nameInput.addEventListener('input', function() {
    const error = validateName(this.value);
    nameError.textContent = error || '';
});

emailInput.addEventListener('input', function() {
    const error = validateEmail(this.value);
    emailError.textContent = error || '';
});

messageInput.addEventListener('input', function() {
    const error = validateMessage(this.value);
    messageError.textContent = error || '';
});

// Form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get values
    const name = nameInput.value;
    const email = emailInput.value;
    const message = messageInput.value;
    
    // Validate all fields
    const nameValidationError = validateName(name);
    const emailValidationError = validateEmail(email);
    const messageValidationError = validateMessage(message);
    
    // Display errors
    nameError.textContent = nameValidationError || '';
    emailError.textContent = emailValidationError || '';
    messageError.textContent = messageValidationError || '';
    
    // Check if there are any errors
    if (nameValidationError || emailValidationError || messageValidationError) {
        return;
    }
    
    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
    
    // Simulate form submission (like sending to server)
    setTimeout(function() {
        // Show success message
        successMessage.classList.add('show');
        
        // Reset form
        form.reset();
        
        // Clear error messages
        nameError.textContent = '';
        emailError.textContent = '';
        messageError.textContent = '';
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Form';
        
        // Hide success message after 3 seconds
        setTimeout(function() {
            successMessage.classList.remove('show');
        }, 3000);
        
        // Optional: Store in localStorage to show previous submissions
        const submission = {
            name: name,
            email: email,
            message: message,
            timestamp: new Date().toISOString()
        };
        
        // Get existing submissions from localStorage
        let submissions = localStorage.getItem('formSubmissions');
        if (submissions) {
            submissions = JSON.parse(submissions);
        } else {
            submissions = [];
        }
        
        // Add new submission
        submissions.push(submission);
        
        // Save back to localStorage
        localStorage.setItem('formSubmissions', JSON.stringify(submissions));
        
        console.log('Form submitted:', submission);
    }, 500);
});
