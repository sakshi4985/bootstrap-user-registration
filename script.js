// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', function() {
    // Get form and input elements
    const form = document.getElementById('registrationForm');
    const firstNameInput = document.getElementById('firstName');
    const lastNameInput = document.getElementById('lastName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const termsCheckbox = document.getElementById('terms');
    const togglePasswordButton = document.getElementById('togglePassword');
    
    // Toggle password visibility
    if (togglePasswordButton) {
        togglePasswordButton.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Toggle icon
            const icon = this.querySelector('i');
            icon.classList.toggle('bi-eye');
            icon.classList.toggle('bi-eye-slash');
        });
    }
    
    // Form validation
    if (form) {
        // Add Bootstrap validation on submit
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            if (!form.checkValidity()) {
                event.stopPropagation();
                form.classList.add('was-validated');
            } else {
                // All validations passed
                validatePasswords();
                
                if (validatePasswords()) {
                    // In a real application, submit the form to the server
                    showSuccessMessage();
                }
            }
        });
        
        // Real-time validation for each field
        firstNameInput.addEventListener('input', function() {
            validateName(firstNameInput);
        });
        
        lastNameInput.addEventListener('input', function() {
            validateName(lastNameInput);
        });
        
        emailInput.addEventListener('input', function() {
            validateEmail();
        });
        
        passwordInput.addEventListener('input', function() {
            validatePassword();
        });
        
        confirmPasswordInput.addEventListener('input', function() {
            validateConfirmPassword();
        });
    }
    
    // Custom validation functions
    function validateName(input) {
        if (input.value.trim().length < 2) {
            input.setCustomValidity('Name must be at least 2 characters long');
        } else {
            input.setCustomValidity('');
        }
    }
    
    function validateEmail() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(emailInput.value)) {
            emailInput.setCustomValidity('Please enter a valid email address');
        } else {
            emailInput.setCustomValidity('');
        }
    }
    
    function validatePassword() {
        const value = passwordInput.value;
        
        // Check password requirements
        const hasMinLength = value.length >= 8;
        const hasUppercase = /[A-Z]/.test(value);
        const hasLowercase = /[a-z]/.test(value);
        const hasNumber = /[0-9]/.test(value);
        const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value);
        
        if (!hasMinLength || !hasUppercase || !hasLowercase || !hasNumber || !hasSpecial) {
            passwordInput.setCustomValidity('Password does not meet all requirements');
        } else {
            passwordInput.setCustomValidity('');
        }
        
        // Update confirm password validation if needed
        if (confirmPasswordInput.value) {
            validateConfirmPassword();
        }
    }
    
    function validateConfirmPassword() {
        if (confirmPasswordInput.value !== passwordInput.value) {
            confirmPasswordInput.setCustomValidity('Passwords must match');
        } else {
            confirmPasswordInput.setCustomValidity('');
        }
    }
    
    function validatePasswords() {
        validatePassword();
        validateConfirmPassword();
        
        return !passwordInput.validity.customError && !confirmPasswordInput.validity.customError;
    }
    
    // Show success message (in a real app, this would submit the form)
    function showSuccessMessage() {
        // Create success alert
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-success alert-dismissible fade show';
        alertDiv.innerHTML = `
            <strong>Success!</strong> Your account has been created successfully.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        
        // Insert after the form
        form.parentNode.insertBefore(alertDiv, form.nextSibling);
        
        // Reset form after success
        form.reset();
        form.classList.remove('was-validated');
        
        // Scroll to success message
        alertDiv.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});
