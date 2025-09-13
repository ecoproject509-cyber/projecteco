// DOM Elements
const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");
const closeButtons = document.querySelectorAll(".close");
const switchToRegister = document.getElementById("switchToRegister");
const switchToLogin = document.getElementById("switchToLogin");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const feedbackForm = document.getElementById("feedbackForm");
const navLinks = document.querySelectorAll("nav a");

// Show Login Modal
loginBtn.addEventListener("click", () => {
  loginModal.style.display = "flex";
});

// Show Register Modal
registerBtn.addEventListener("click", () => {
  registerModal.style.display = "flex";
});

// Close Modals
closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    loginModal.style.display = "none";
    registerModal.style.display = "none";
  });
});

// Switch to Register Modal
switchToRegister.addEventListener("click", (e) => {
  e.preventDefault();
  loginModal.style.display = "none";
  registerModal.style.display = "flex";
});

// Switch to Login Modal
switchToLogin.addEventListener("click", (e) => {
  e.preventDefault();
  registerModal.style.display = "none";
  loginModal.style.display = "flex";
});

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === loginModal) {
    loginModal.style.display = "none";
  }
  if (e.target === registerModal) {
    registerModal.style.display = "none";
  }
});

// Login Form
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email && password) {
    alert("Login successful! Welcome to GreenMitra.");
    loginModal.style.display = "none";
    loginBtn.textContent = "My Account";
    registerBtn.style.display = "none";
  } else {
    alert("Please fill in all fields.");
  }
});

// Register Form
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const fullName = document.getElementById("fullName").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (!fullName || !email || !password || !confirmPassword) {
    alert("Please fill in all fields.");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  alert("Registration successful! Welcome to GreenMitra.");
  registerModal.style.display = "none";
  loginBtn.textContent = "My Account";
  registerBtn.style.display = "none";
});

// Feedback Form
feedbackForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const userName = document.getElementById("userName").value;
  const userEmail = document.getElementById("userEmail").value;
  const userRole = document.getElementById("userRole").value;
  const feedbackCategory = document.getElementById("feedbackCategory").value;
  const feedbackText = document.getElementById("feedbackText").value;
  const feedbackRating = document.getElementById("feedbackRating").value;

  if (!userName || !userEmail || !feedbackText) {
    alert("Please fill in all required fields.");
    return;
  }

  const feedback = {
    userName,
    userEmail,
    userRole,
    feedbackCategory,
    feedbackText,
    feedbackRating,
    timestamp: new Date().toISOString(),
  };

  const existingFeedback =
    JSON.parse(localStorage.getItem("wasteFeedback")) || [];
  existingFeedback.push(feedback);

  localStorage.setItem("wasteFeedback", JSON.stringify(existingFeedback));

  alert(
    "Thank you for your feedback! Your opinion helps us improve waste management services."
  );
  feedbackForm.reset();
});

// Smooth scrolling for nav links
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");

    const targetId = link.getAttribute("href");
    if (targetId !== "#") {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 70,
          behavior: "smooth",
        });
      }
    }
  });
});

// Animate on scroll
const animateOnScroll = () => {
  const elements = document.querySelectorAll(
    ".feature-card, .waste-card, .flow-step, .stat-card"
  );

  elements.forEach((element) => {
    const elementPosition = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;

    if (elementPosition < screenPosition) {
      element.style.opacity = 1;
      element.style.transform = "translateY(0)";
    }
  });
};

document
  .querySelectorAll(".feature-card, .waste-card, .flow-step, .stat-card")
  .forEach((element) => {
    element.style.opacity = 0;
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  });

window.addEventListener("scroll", animateOnScroll);
window.addEventListener("load", animateOnScroll);

// Chart.js Pie Chart
const initChart = () => {
  const ctx = document.getElementById("wasteChart").getContext("2d");
  new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Wet Waste", "Dry Recyclables", "Hazardous Waste", "Residual Waste"],
      datasets: [
        {
          data: [55, 25, 5, 15],
          backgroundColor: ["#03dac6", "#bb86fc", "#cf6679", "#888888"],
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom" },
        title: { display: true, text: "Typical Urban Waste Composition" },
      },
    },
  });
};

window.addEventListener("load", initChart);