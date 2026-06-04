import escapeHtml from 'escape-html';

// BEGIN
export default () => {
  const form = document.querySelector('form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get all field values
    const email = form.elements.email ? form.elements.email.value : '';
    const name = form.elements.name ? form.elements.name.value : '';
    const comment = form.elements.comment ? form.elements.comment.value : '';

    // Escape the values
    const safeEmail = escapeHtml(email);
    const safeName = escapeHtml(name);
    const safeComment = escapeHtml(comment);

    // Prepare the HTML to insert
    const resultHtml = `
      <div>
        <p>Feedback has been sent</p>
        <div>Email: ${safeEmail}</div>
        <div>Name: ${safeName}</div>
        <div>Comment: ${safeComment}</div>
      </div>
    `;

    // Replace the form with the result
    form.outerHTML = resultHtml;
  });
};

// END