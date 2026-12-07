(() => {
  const pages = [...document.querySelectorAll('.page')];
  const navButtons = [...document.querySelectorAll('.nav-link')];

  function addExtraTariffs() {
    const tariffGrid = document.querySelector('.tariff-grid');
    if (!tariffGrid) return;

    const contactUrl = 'https://vk.ru/stroynost_bez_sueti';
    const extraTariffs = [
      {
        number: '04',
        badge: 'БОЛЬШЕ ПОДДЕРЖКИ',
        title: 'Максимум',
        description: 'Для тех, кому важны регулярные встречи и дополнительная мотивация.',
        features: ['Всё из формата «Вместе»', 'Групповые встречи с наставником', 'Дополнительные материалы']
      },
      {
        number: '05',
        badge: 'ИНДИВИДУАЛЬНО',
        title: 'Личное сопровождение',
        description: 'Расширенный формат с индивидуальным вниманием на протяжении марафона.',
        features: ['Всё из формата «С наставником»', 'Персональные разборы и рекомендации', 'Приоритетная обратная связь']
      }
    ];

    extraTariffs.forEach((tariff) => {
      const card = document.createElement('article');
      card.className = 'tariff';

      const top = document.createElement('div');
      top.className = 'tariff-top';
      const number = document.createElement('span');
      number.className = 'tariff-no';
      number.textContent = tariff.number;
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = tariff.badge;
      top.append(number, badge);

      const title = document.createElement('h3');
      title.textContent = tariff.title;
      const description = document.createElement('p');
      description.textContent = tariff.description;
      const list = document.createElement('ul');
      tariff.features.forEach((feature) => {
        const item = document.createElement('li');
        item.textContent = feature;
        list.append(item);
      });

      const link = document.createElement('a');
      link.className = 'tariff-link';
      link.href = contactUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.append(document.createTextNode('Уточнить условия '));
      const arrow = document.createElement('span');
      arrow.textContent = '↗';
      link.append(arrow);

      card.append(top, title, description, list, link);
      tariffGrid.append(card);
    });
  }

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

  addExtraTariffs();

  document.querySelectorAll('[data-page]').forEach((control) => {
    control.addEventListener('click', (event) => {
      event.preventDefault();
      showPage(control.dataset.page);
    });
  });

  navButtons.forEach((button) => {
    button.setAttribute('aria-controls', button.dataset.page);
  });

  const initialPage = window.location.hash.slice(1);
  showPage(pages.some((page) => page.id === initialPage) ? initialPage : 'home');
})();