// Email validation
export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Password validation
export const validatePassword = (password) => {
    return password && password.length >= 6;
};

// Required field validation
export const validateRequired = (value) => {
    return value && value.trim().length > 0;
};

// Form validation helper
export const validateLoginForm = (data) => {
    const errors = {};

    if (!validateRequired(data.email)) {
        errors.email = 'Email is required';
    } else if (!validateEmail(data.email)) {
        errors.email = 'Invalid email format';
    }

    if (!validateRequired(data.password)) {
        errors.password = 'Password is required';
    } else if (!validatePassword(data.password)) {
        errors.password = 'Password must be at least 6 characters';
    }

    return errors;
};

export const validateRegisterForm = (data) => {
    const errors = {};

    if (!validateRequired(data.name)) {
        errors.name = 'Name is required';
    }

    if (!validateRequired(data.email)) {
        errors.email = 'Email is required';
    } else if (!validateEmail(data.email)) {
        errors.email = 'Invalid email format';
    }

    if (!validateRequired(data.password)) {
        errors.password = 'Password is required';
    } else if (!validatePassword(data.password)) {
        errors.password = 'Password must be at least 6 characters';
    }

    if (!validateRequired(data.confirmPassword)) {
        errors.confirmPassword = 'Confirm password is required';
    } else if (data.password !== data.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
    }

    return errors;
};

export const validateTaskForm = (data) => {
    const errors = {};

    if (!validateRequired(data.title)) {
        errors.title = 'Task title is required';
    }

    if (!validateRequired(data.description)) {
        errors.description = 'Description is required';
    }

    if (!data.dueDate) {
        errors.dueDate = 'Due date is required';
    }

    if (!data.priority) {
        errors.priority = 'Priority is required';
    }

    return errors;
};
