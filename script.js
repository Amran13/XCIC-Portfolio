function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}



// Timeline animation
// const timelineItems = document.querySelectorAll(".timeline-item");

// const observer = new IntersectionObserver(
//   (entries) => {
//     entries.forEach((entry) => {
//       if (entry.isIntersecting) {
//         const delay = entry.target.getAttribute("data-delay") || 0;
//         setTimeout(() => {
//           entry.target.classList.add("show");
//         }, delay);
//       }
//     });
//   },
//   { threshold: 0.5 }
// );

// timelineItems.forEach((item) => {
//   observer.observe(item);
// });

// Timeline Scroll Animation
// Timeline animation
const timelineItems = document.querySelectorAll(".timeline-item");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute("data-delay") || 0;
        setTimeout(() => {
          entry.target.classList.add("show");
        }, delay);
      }
    });
  },
  { threshold: 0.5 }
);

timelineItems.forEach((item) => {
  observer.observe(item);
});
