// Typing effect
const text = "Web Developer | IT Engineering Student";
let i = 0;

function typing() {
  document.querySelector(".typing").textContent = text.slice(0, i++);
  if (i <= text.length) setTimeout(typing, 100);
}
typing();

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
window.addEventListener("scroll", () => {
  reveals.forEach(section => {
    if (section.getBoundingClientRect().top < window.innerHeight - 100) {
      section.classList.add("active");
    }
  });
});

// Mobile menu
document.querySelector(".menu-toggle").onclick = () => {
  document.querySelector(".nav-links").classList.toggle("open");
};

// Resume modal
const openResume = document.getElementById("openResume");
const openResumeBtn = document.getElementById("openResumeBtn");
const resumeModal = document.getElementById("resumeModal");
const closeResume = document.getElementById("closeResume");

function showResume(e) {
  e.preventDefault();
  resumeModal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

openResume.addEventListener("click", showResume);
openResumeBtn.addEventListener("click", showResume);

closeResume.addEventListener("click", () => {
  resumeModal.style.display = "none";
  document.body.style.overflow = "auto";
});

resumeModal.addEventListener("click", (e) => {
  if (e.target === resumeModal) {
    resumeModal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});
