const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -48px 0px",
    },
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelector(".newsletter-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");

  if (input) {
    input.value = "";
    input.placeholder = "You're in. Next drop lands on Friday.";
  }
});

// Modal functionality
const applicationModal = document.getElementById("applicationModal");
const registrationModal = document.getElementById("registrationModal");
const applicationForm = document.getElementById("applicationForm");
const registrationForm = document.getElementById("registrationForm");

// Open modals
document.querySelector('a[href="#join"]')?.addEventListener("click", (e) => {
  e.preventDefault();
  applicationModal.classList.add("is-open");
});

// Handle Register Now buttons specifically (they have href="#register")
document.querySelectorAll('a[href="#register"]').forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    registrationModal.classList.add("is-open");
  });
});

// Also handle any buttons with text "Register Now" as fallback
document.querySelectorAll('a').forEach(link => {
  if (link.textContent.includes("Register Now") && !link.href.includes("#register")) {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      registrationModal.classList.add("is-open");
    });
  }
});

// Handle Apply Now button specifically
document.querySelectorAll('a').forEach(link => {
  if (link.textContent.includes("Apply Now")) {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      applicationModal.classList.add("is-open");
    });
  }
});

// Close modals
document.querySelectorAll(".modal-close").forEach(closeBtn => {
  closeBtn.addEventListener("click", () => {
    applicationModal.classList.remove("is-open");
    registrationModal.classList.remove("is-open");
  });
});

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === applicationModal || e.target === registrationModal) {
    applicationModal.classList.remove("is-open");
    registrationModal.classList.remove("is-open");
  }
});


// Handle application form submission
applicationForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  
  alert(" Application submitted successfully! We'll contact you soon.");
  applicationForm.reset();
  applicationModal.classList.remove("is-open");
});

// Handle registration form submission
registrationForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  
  alert("🏆 Registration successful! We'll send you tournament details soon.");
  registrationForm.reset();
  registrationModal.classList.remove("is-open");
});
