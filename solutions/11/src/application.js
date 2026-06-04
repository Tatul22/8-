import 'whatwg-fetch';

export default () => {
  // BEGIN
  // Найти все input с data-autocomplete
  document.querySelectorAll('input[data-autocomplete]').forEach(input => {
    // Получить URL для этого autocomplete
    const urlTemplate = input.dataset.autocomplete;
    const autocompleteName = input.dataset.autocompleteName;

    // Получить ul, который будет связан с этим input
    const ul = document.querySelector(`ul[data-autocomplete-name="${autocompleteName}"]`);
    if (!ul) return;

    // Добавить обработчик событий input
    input.addEventListener('input', async (e) => {
      const value = e.target.value;

      // Сформировать URL с query параметром search
      const urlObject = new URL(urlTemplate, window.location.origin);
      urlObject.searchParams.set('search', value);

      try {
        const resp = await fetch(urlObject.href);
        if (!resp.ok) return; // не обновлять список, если ошибка
        const data = await resp.json();

        // Очистить список ul
        ul.innerHTML = '';

        if (data.length === 0) {
          const li = document.createElement('li');
          li.textContent = 'Nothing';
          ul.appendChild(li);
        } else {
          data.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            ul.appendChild(li);
          });
        }
      } catch (err) {
        // В случае ошибки не обновлять список
      }
    });
  });
  // END
};
