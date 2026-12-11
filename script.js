// =========================
// PORTFOLIO Muhammad Azka ArRasya
// =========================

// Efek teks mengetik
const typingElement = document.getElementById("typing");
const words = ["Web Developer", "UI/UX Enthusiast", "IT Enthusiast"];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  if (!typingElement) return;

  const currentWord = words[wordIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingElement.textContent = currentWord.substring(0, charIndex);

  let delay = deleting ? 55 : 100;

  if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    delay = 1300;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay = 350;
  }

  setTimeout(typeEffect, delay);
}
typeEffect();

// Menu navigasi untuk perangkat mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

// Tahun footer otomatis
const currentYear = document.getElementById("currentYear");
if (currentYear) currentYear.textContent = new Date().getFullYear();

// Sistem feedback sederhana menggunakan LocalStorage
const feedbackForm = document.getElementById("feedbackForm");
const formMessage = document.getElementById("formMessage");
const commentCount = document.getElementById("commentCount");
const commentsModal = document.getElementById("commentsModal");
const commentsContainer = document.getElementById("commentsContainer");
const openCommentsBtn = document.getElementById("openCommentsBtn");
const closeCommentsBtn = document.getElementById("closeCommentsBtn");

const STORAGE_KEY = "ahmadRezaPortfolioComments";

function getComments() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveComments(comments) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

function updateCommentCount() {
  if (commentCount) commentCount.textContent = getComments().length;
}

function renderComments() {
  if (!commentsContainer) return;

  const comments = getComments();
  commentsContainer.innerHTML = "";

  if (comments.length === 0) {
    commentsContainer.innerHTML = `
      <div class="empty-comments">
        <i class="fa-regular fa-comments"></i>
        Belum ada komentar. Jadilah yang pertama memberikan masukan!
      </div>`;
    return;
  }

  comments.slice().reverse().forEach((comment) => {
    const item = document.createElement("article");
    item.className = "comment-item";

    const name = document.createElement("strong");
    name.textContent = comment.name;

    const date = document.createElement("small");
    date.textContent = comment.date;

    const message = document.createElement("p");
    message.textContent = comment.message;

    item.append(name, date, message);
    commentsContainer.appendChild(item);
  });
}

feedbackForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const message = document.getElementById("userMessage").value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = "Mohon lengkapi semua kolom.";
    return;
  }

  const comments = getComments();
  comments.push({
    name,
    email,
    message,
    date: new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric"
    })
  });

  saveComments(comments);
  feedbackForm.reset();
  formMessage.textContent = "Terima kasih! Masukan berhasil disimpan di browser ini.";
  updateCommentCount();
  renderComments();
});

// Buka dan tutup popup komentar
function openModal() {
  renderComments();
  commentsModal.classList.add("show");
  commentsModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeCommentsBtn?.focus();
}

function closeModal() {
  commentsModal.classList.remove("show");
  commentsModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  openCommentsBtn?.focus();
}

openCommentsBtn?.addEventListener("click", openModal);
closeCommentsBtn?.addEventListener("click", closeModal);

commentsModal?.addEventListener("click", (event) => {
  if (event.target === commentsModal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && commentsModal?.classList.contains("show")) {
    closeModal();
  }
});

// Inisialisasi saat halaman dibuka
updateCommentCount();
