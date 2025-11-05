

$(document).ready(function() {
    // Home page button events
    $("#homeLoginBtn").click(function() {
        showAuthSection();
        $("#login-tab").click();
    });
    
    $("#homeSignupBtn").click(function() {
        showAuthSection();
        $("#signup-tab").click();
    });
    
    $("#forgotPasswordLink").click(function(e) {
        e.preventDefault();
        alert("Password reset functionality would be implemented here.");
    });
    
    // Real-time validation for username
    $("#signupUsername").on("input", function() {
        const username = $(this).val();
        const isValid = validateUsername(username);
        
        if (username.length > 0) {
            if (isValid) {
                $(this).css("border-color", "#10b981").css("border-width", "2px");
                $("#usernameError").text("");
            } else {
                $(this).css("border-color", "#ef4444").css("border-width", "2px");
                if (username.length < 3) {
                    $("#usernameError").text("Username must be at least 3 characters.");
                } else if (username.length > 20) {
                    $("#usernameError").text("Username must not exceed 20 characters.");
                } else {
                    $("#usernameError").text("Username must contain only letters, numbers, and underscores.");
                }
            }
        } else {
            $(this).css("border-color", "#e2e8f0").css("border-width", "1px");
            $("#usernameError").text("");
        }
    });
    
    // Real-time validation for email
    $("#signupEmail").on("input", function() {
        const email = $(this).val();
        const isValid = validateEmail(email);
        
        if (email.length > 0) {
            if (isValid) {
                $(this).css("border-color", "#10b981").css("border-width", "2px");
                $("#emailError").text("");
            } else {
                $(this).css("border-color", "#ef4444").css("border-width", "2px");
                $("#emailError").text("Please enter a valid email address (e.g., user@example.com).");
            }
        } else {
            $(this).css("border-color", "#e2e8f0").css("border-width", "1px");
            $("#emailError").text("");
        }
    });
    
    // Real-time validation for mobile
    $("#signupMobile").on("input", function() {
        const mobile = $(this).val();
        const isValid = validateMobile(mobile);
        
        if (mobile.length > 0) {
            if (isValid) {
                $(this).css("border-color", "#10b981").css("border-width", "2px");
                $("#mobileError").text("");
            } else {
                $(this).css("border-color", "#ef4444").css("border-width", "2px");
                if (mobile.length !== 10) {
                    $("#mobileError").text("Mobile number must be exactly 10 digits.");
                } else {
                    $("#mobileError").text("Mobile number must contain only digits.");
                }
            }
        } else {
            $(this).css("border-color", "#e2e8f0").css("border-width", "1px");
            $("#mobileError").text("");
        }
    });
    
    // Real-time validation for password
    $("#signupPassword").on("input", function() {
        const password = $(this).val();
        const strength = getPasswordStrength(password);
        
        if (password.length === 0) {
            $(this).css("border-color", "#e2e8f0").css("border-width", "1px");
        } else if (strength === "strong") {
            $(this).css("border-color", "#10b981").css("border-width", "2px");
        } else if (strength === "medium") {
            $(this).css("border-color", "#f59e0b").css("border-width", "2px");
        } else {
            $(this).css("border-color", "#ef4444").css("border-width", "2px");
        }
    });
    
    // Confirm password validation
    $("#signupConfirmPassword").on("input", function() {
        const password = $("#signupPassword").val();
        const confirmPassword = $(this).val();
        
        if (confirmPassword.length > 0) {
            if (password === confirmPassword) {
                $(this).css("border-color", "#10b981").css("border-width", "2px");
                $("#confirmPasswordError").text("");
            } else {
                $(this).css("border-color", "#ef4444").css("border-width", "2px");
                $("#confirmPasswordError").text("Passwords do not match.");
            }
        } else {
            $(this).css("border-color", "#e2e8f0").css("border-width", "1px");
            $("#confirmPasswordError").text("");
        }
    });
    
    // Signup form submission
    $("#signupForm").submit(async function(e) {
        e.preventDefault();
        
        const username = $("#signupUsername").val();
        const email = $("#signupEmail").val();
        const mobile = $("#signupMobile").val();
        const role = $("#signupRole").val();
        const password = $("#signupPassword").val();
        const confirmPassword = $("#signupConfirmPassword").val();
        
        // Validate username
        if (!validateUsername(username)) {
            $("#usernameError").text("Username must be 3-20 characters with only letters, numbers, and underscores.");
            return;
        }
        
        // Validate email
        if (!validateEmail(email)) {
            $("#emailError").text("Please enter a valid email address (e.g., user@example.com).");
            return;
        }
        
        // Validate mobile
        if (!validateMobile(mobile)) {
            $("#mobileError").text("Mobile number must be exactly 10 digits.");
            return;
        }
        
        // Validate role
        if (!role) {
            $("#roleError").text("Please select a role.");
            return;
        }
        
        console.log(role)
        
        // Validate password
        if (!validatePassword(password)) {
            $("#passwordError").text("Password must be at least 8 characters with at least 1 uppercase letter, 1 lowercase letter, and 1 number.");
            return;
        }
        
        // Validate confirm password
        if (password !== confirmPassword) {
            $("#confirmPasswordError").text("Passwords do not match.");
            return;
        }
        
        try {
            const correctRole = role[0].toUpperCase() + role.substring(1)

            console.log(correctRole);
        const response = await fetch(`${API_URL}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, mobile, role:correctRole, password })
        });
        const data = await response.json();
        console.log(data)
        if (!data.success) {
            $("#signupAlert")
                .text(data.message || "Signup failed.")
                .removeClass("hidden alert-success")
                .addClass("alert-danger");
            return;
        }

        $("#signupAlert")
            .text("Account created successfully! Please login.")
            .removeClass("hidden alert-danger")
            .addClass("alert-success");

        $("#signupForm")[0].reset();
        $(".validation-error").text("");
        setTimeout(() => $("#login-tab").click(), 1500);

    } catch (error) {
        console.error("Signup error:", error);
        $("#signupAlert")
            .text("Server error. Please try again later.")
            .removeClass("hidden alert-success")
            .addClass("alert-danger");
    }
});
    
    // Login form submission
    $("#loginForm").submit(async function(e) {
        e.preventDefault();
        
        const email = $("#loginEmail").val();
        const password = $("#loginPassword").val();
        const role = $("#userRole").val();
        
        try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, role })
        });

        const data = await response.json();

        if (!data.success) {
            $("#loginAlert")
                .text(data.message || "Invalid email or password.")
                .removeClass("hidden alert-success")
                .addClass("alert-danger");
            return;
        }

        const user = data.user;
        window.currentUser = user;
        localStorage.setItem("currentUser", JSON.stringify(user));

        // Redirect to dashboard based on role
        if (user.role.toLowerCase() === "admin") {
            loadAdminDashboard();
        } else if (user.role.toLowerCase() === "owner") {
            loadOwnerDashboard();
        } else {
            if (user.location && user.location !== 'Not Set') {
                await loadUserDashboard()
            } else {
                showSection("location");
            }
        }

    } catch (error) {
        console.error("Login error:", error);
        $("#loginAlert")
            .text("Server error. Please try again later.")
            .removeClass("hidden alert-success")
            .addClass("alert-danger");
    }
});
});