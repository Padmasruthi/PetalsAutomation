/* ================= LIGHTWEIGHT PERFORMANCE SCRIPTS ================= */
document.addEventListener("DOMContentLoaded", () => {
  
  // Clean scroll observer avoiding main-thread pipeline blockages
  const productionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("ptl-active");
        // Drop target link allocation immediately to free up browser RAM
        productionObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: "0px 0px -10% 0px",
    threshold: 0.02
  });

  // Attach viewport listeners securely to components
  document.querySelectorAll(".ptl-trigger").forEach(element => {
    productionObserver.observe(element);
  });

  // Smooth, lightweight micro-interactions for links and interactive zones
  const magneticItems = document.querySelectorAll(".ptl-magnetic");
  if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    magneticItems.forEach(item => {
      item.addEventListener("mousemove", (event) => {
        const zone = item.getBoundingClientRect();
        const offsetX = event.clientX - zone.left - (zone.width / 2);
        const offsetY = event.clientY - zone.top - (zone.height / 2);
        item.style.transform = `translate(${offsetX * 0.22}px, ${offsetY * 0.22}px)`;
      });
      item.addEventListener("mouseleave", () => {
        item.style.transform = "translate(0, 0)";
      });
    });
  }
});