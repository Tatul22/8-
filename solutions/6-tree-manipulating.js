// BEGIN
const prettify = (doc) => {
  const divs = doc.querySelectorAll('div');

  divs.forEach((div) => {
    const nodes = Array.from(div.childNodes);

    nodes.forEach((node) => {
      if (node instanceof Text && node.textContent.trim() !== '') {
        const p = doc.createElement('p');
        p.textContent = node.textContent;
        node.replaceWith(p);
      }
    });
  });
};

export default prettify;
// END