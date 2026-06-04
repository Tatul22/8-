// BEGIN
const solution = () => {
  const content = document.body.innerHTML.trim();
  const lines = content.split('\n');
  
  const paragraphs = lines.map((line) => `<p>${line.trim()}</p>`);
  
  document.body.innerHTML = paragraphs.join('\n');
};

solution();
// END