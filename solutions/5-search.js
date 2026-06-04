// BEGIN
const extractData = (doc) => {
  const categoryTitle = doc.querySelector('h1').textContent.trim();
  const categoryDescription = doc.querySelector('.description').textContent.trim();
  
  const articleElements = doc.querySelectorAll('.links > div');
  
  const items = Array.from(articleElements).map((article) => {
    const title = article.querySelector('h2').textContent.trim();
    const description = article.querySelector('p').textContent.trim();
    return { title, description };
  });

  return {
    title: categoryTitle,
    description: categoryDescription,
    items,
  };
};

export default extractData;
// END

