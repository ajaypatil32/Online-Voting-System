document.addEventListener("DOMContentLoaded", function () {
    const darkModeToggle = document.getElementById("darkModeToggle");

    darkModeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        
        // Save user preference
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("darkMode", "enabled");
        } else {
            localStorage.setItem("darkMode", "disabled");
        }
    });

    // Load saved preference
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
    }
});
// OTP Countdown Timer
let countdown;
function startTimer() {
    let timeLeft = 30;
    document.getElementById("resend-otp").disabled = true;
    countdown = setInterval(() => {
        document.getElementById("countdown").innerText = timeLeft;
        timeLeft--;
        if (timeLeft < 0) {
            clearInterval(countdown);
            document.getElementById("resend-otp").disabled = false;
            document.getElementById("otp-timer").innerText = "OTP expired. Request a new OTP.";
        }
    }, 1000);
}

// Simulated OTP Send Function
function sendOTP() {
    let aadhaar = document.getElementById("aadhaar").value;
    if (aadhaar.length !== 12 || isNaN(aadhaar)) {
        alert("Please enter a valid 12-digit Aadhaar number.");
        return;
    }
    alert("OTP has been sent to your registered mobile number.");
    document.getElementById("otp-section").style.display = "block";
    startTimer();
}

// Simulated OTP Verification
function verifyOTP() {
    let otp = document.getElementById("otp").value;
    if (otp.length !== 6 || isNaN(otp)) {
        alert("Please enter a valid 6-digit OTP.");
        return;
    }
    alert("OTP verified successfully!");
    document.getElementById("voting-section").style.display = "block";
}

// Simulated Voting System with Redirect
function castVote() {
    let candidate = document.getElementById("candidate-select").value;
    alert(`You have successfully voted for ${candidate}. Redirecting...`);
    
    // Redirect to Vote Success Page after 3 seconds
    setTimeout(() => {
        window.location.href = "vote-success.html";
    }, 3000);
}
document.getElementById("registerForm").addEventListener("submit", function (event) {
    event.preventDefault(); 

    const userData = {
        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
    };

    localStorage.setItem("user", JSON.stringify(userData));

    alert("Registration successful!");
    window.location.href = "settings.html"; // Redirect to settings page
});
// Sticky Header on Scroll
window.addEventListener('scroll', function () {
    let header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
document.querySelector('.menu-toggle').addEventListener('click', function () {
    document.querySelector('.menu').classList.toggle('active');
});
