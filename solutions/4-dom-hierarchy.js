// BEGIN
const extractData = (documentElement) => {
  const paragraphs = documentElement.getElementsByTagName('p');
  return Array.from(paragraphs).map((p) => p.textContent.trim());
};

export default extractData;
// END