// Mobile Menu Toggle
// const mobileMenu = document.getElementById("mobileMenu");
// const navMenu = document.getElementById("navMenu");

// mobileMenu.addEventListener("click", function () {
//   navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex";
//   navMenu.style.position = "absolute";
//   navMenu.style.top = "100%";
//   navMenu.style.left = "0";
//   navMenu.style.right = "0";
//   navMenu.style.backgroundColor = "white";
//   navMenu.style.flexDirection = "column";
//   navMenu.style.padding = "1rem";
//   navMenu.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
// });

// // Smooth Scrolling for Navigation Links
// document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
//   anchor.addEventListener("click", function (e) {
//     e.preventDefault();
//     const target = document.querySelector(this.getAttribute("href"));
//     if (target) {
//       target.scrollIntoView({
//         behavior: "smooth",
//         block: "start",
//       });
//     }
//   });
// });

const mobileMenu = document.querySelector('.mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', function (e) {
  navMenu.classList.toggle('open');
  e.stopPropagation(); // Supaya klik hamburger tidak trigger close
});

// Tutup menu jika klik di luar navMenu & mobileMenu
document.addEventListener('click', function (e) {
  if (navMenu.classList.contains('open')) {
    // Cek jika klik bukan di navMenu atau mobileMenu
    if (!navMenu.contains(e.target) && !mobileMenu.contains(e.target)) {
      navMenu.classList.remove('open');
    }
  }
});

// Header Background on Scroll
window.addEventListener("scroll", function () {
  const header = document.querySelector(".header");
  if (window.scrollY > 100) {
    header.style.backgroundColor = "rgba(255, 255, 255, 0.95)";
    header.style.backdropFilter = "blur(10px)";
  } else {
    header.style.backgroundColor = "#fff";
    header.style.backdropFilter = "none";
  }
});

// Form Submission
const contact = document.getElementById("contact");
const loading = document.getElementById("loading");

contact.addEventListener("submit", function (e) {
  e.preventDefault();

  // Show loading
  loading.classList.add("show");

  // Get form data
  const formData = new FormData(contact);
  const data = Object.fromEntries(formData);

  // Simulate form submission
  setTimeout(() => {
    loading.classList.remove("show");
    alert(
      "Terima kasih! Pesan Anda telah dikirim. Tim kami akan menghubungi Anda segera."
    );
    contact.reset();
  }, 2000);
});

// Product Cards Animation on Scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.transform = "translateY(0)";
      entry.target.style.opacity = "1";
    }
  });
}, observerOptions);

// Observe all product cards
document.querySelectorAll(".product-card, .feature-card").forEach((card) => {
  card.style.transform = "translateY(30px)";
  card.style.opacity = "0";
  card.style.transition = "all 0.6s ease";
  observer.observe(card);
});

// Add hover effect to buttons
document
  .querySelectorAll(".btn-primary, .btn-secondary, .btn-detail, .btn-send")
  .forEach((button) => {
    button.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-2px)";
    });

    button.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });

// Dynamic pricing (simulate real-time updates)
function updatePricing() {
  const prices = document.querySelectorAll(".product-price");
  prices.forEach((price) => {
    const originalPrice = price.textContent;
    price.style.transition = "all 0.3s ease";
  });
}

// Counter animation for specs
function animateCounters() {
  const counters = document.querySelectorAll(".spec-item span");
  counters.forEach((counter) => {
    const text = counter.textContent;
    if (text.includes("kg") || text.includes("m³") || text.includes("mm")) {
      counter.style.fontWeight = "bold";
      counter.style.color = "#0d47a1";
    }
  });
}

// Initialize animations
document.addEventListener("DOMContentLoaded", function () {
  updatePricing();
  animateCounters();

  // Add loading animation to page
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "1";
  }, 100);
});

// WhatsApp Integration (optional)
function openWhatsApp(message = "") {
  const phone = "6282288159186"; // Replace with actual phone number
  const defaultMessage =
    message ||
    "Halo, saya tertarik dengan produk excavator Anda. Mohon informasi lebih lanjut.";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(
    defaultMessage
  )}`;
  window.open(url, "_blank");
}

// Add WhatsApp buttons to product cards
// document.querySelectorAll(".btn-detail").forEach((button, index) => {
//   const productTitle = button
//     .closest(".product-card")
//     .querySelector(".product-title").textContent;
//   button.addEventListener("click", function (e) {
//     e.preventDefault();
//     openWhatsApp(
//       `Saya tertarik dengan produk ${productTitle}. Mohon informasi detail dan harga terbaru.`
//     );
//   });
// });

// Form Submission - Kirim ke WhatsApp
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const email = document.getElementById("email").value;
  const pesan = document.getElementById("pesan").value;
  const phone = "6282288159186"; // Nomor WA tujuan

  // Format pesan
  const text = `Halo, saya ingin bertanya:%0ANama: ${nama}%0AEmail: ${email}%0APesan: ${pesan}`;

  // Buka WhatsApp (mobile/app/desktop)
  window.open(`https://wa.me/${phone}?text=${text}`, "_blank");

  // Tampilkan pop-up sukses
  setTimeout(() => {
    alert(
      "Pesan Anda berhasil diarahkan ke WhatsApp admin. Silakan lanjutkan pengiriman di WhatsApp."
    );
    contactForm.reset();
  }, 500);
});

// Image lazy loading simulation
function lazyLoadImages() {
  const images = document.querySelectorAll(".product-image");
  images.forEach((img, index) => {
    img.style.backgroundImage = `linear-gradient(45deg, ${getRandomColor()}, ${getRandomColor()})`;
    img.addEventListener("mouseover", function () {
      this.style.transform = "scale(1.05)";
      this.style.transition = "transform 0.3s ease";
    });
    img.addEventListener("mouseout", function () {
      this.style.transform = "scale(1)";
    });
  });
}

function getRandomColor() {
  const colors = [
    "#f39c12",
    "#e67e22",
    "#e74c3c",
    "#9b59b6",
    "#3498db",
    "#1abc9c",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Initialize lazy loading
setTimeout(lazyLoadImages, 500);

// Search functionality (for future enhancement)
function initializeSearch() {
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Cari produk...";
  searchInput.style.display = "none"; // Hidden for now
}

// Newsletter subscription (for future enhancement)
function initializeNewsletter() {
  // Newsletter subscription logic would go here
  console.log("Newsletter feature ready for implementation");
}

// Initialize all features
window.addEventListener("load", function () {
  initializeSearch();
  initializeNewsletter();

  // Performance optimization
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      console.log("Service Worker not available");
    });
  }
});

// Scroll to top functionality
const scrollToTop = document.createElement("button");
scrollToTop.innerHTML = "↑";
scrollToTop.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #0d47a1;
            color: white;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            transition: all 0.3s ease;
            z-index: 1000;
        `;

document.body.appendChild(scrollToTop);

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollToTop.style.opacity = "1";
  } else {
    scrollToTop.style.opacity = "0";
  }
});

scrollToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Product comparison feature (basic)
let selectedProducts = [];

function addToComparison(productId) {
  if (selectedProducts.length < 3 && !selectedProducts.includes(productId)) {
    selectedProducts.push(productId);
    updateComparisonUI();
  }
}

function updateComparisonUI() {
  // Update comparison UI (implementation would depend on design requirements)
  console.log("Products selected for comparison:", selectedProducts);
}

// Initialize tooltips for specifications
document.querySelectorAll(".spec-item").forEach((item) => {
  item.title = "Klik untuk detail spesifikasi";
  item.style.cursor = "help";
});
