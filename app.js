(() => {
  const pages = [...document.querySelectorAll('.page')];
  const navButtons = [...document.querySelectorAll('.nav-link')];

  function showPage(pageId) {
    const target = pages.find((page) => page.id === pageId);
    if (!target) return;
    pages.forEach((page) => {
      const isCurrent = page === target;
      page.classList.toggle('active', isCurrent);
      page.setAttribute('aria-hidden', String(!isCurrent));
    });
    navButtons.forEach((button) => {
      const isCurrent = button.dataset.page === pageId;
      button.classList.toggle('active', isCurrent);
      if (isCurrent) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('[data-page]').forEach((control) => {
    control.addEventListener('click', (event) => {
      event.preventDefault();
      showPage(control.dataset.page);
    });
  });

  document.querySelectorAll('.nav-link').forEach((button) => {
    button.setAttribute('aria-controls', button.dataset.page);
  });

  const initialPage = window.location.hash.slice(1);
  showPage(pages.some((page) => page.id === initialPage) ? initialPage : 'home');
})();
