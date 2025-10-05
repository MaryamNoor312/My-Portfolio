
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.skill-fill').forEach(bar => {
          bar.classList.add('animated');
        });
      }
    });
  });

  observer.observe(document.querySelector('#skills'));

  const observers = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.skill-fill').forEach(bar => {
          bar.classList.add('animated');
        });
      }
    });
  });

  observer.observers(document.querySelector('#skills'));

        window.addEventListener("load", () => {
        document.querySelector(".html").classList.add("animated");
        document.querySelector(".css").classList.add("animated");
        document.querySelector(".js").classList.add("animated");
      });