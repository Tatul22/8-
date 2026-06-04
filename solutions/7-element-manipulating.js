import camelCase from 'lodash/camelCase';

// BEGIN
const normalize = (doc) => {
  const elements = doc.body.getElementsByTagName('*');

  Array.from(elements).forEach((element) => {
    const classList = Array.from(element.classList);
    
    if (classList.length > 0) {
      const normalizedClasses = classList.map((className) => camelCase(className));
      element.className = normalizedClasses.join(' ');
    }
  });
};

export default normalize;
// END