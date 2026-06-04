export default () => {
  // BEGIN
  const button = document.getElementById('alert-generator');
  const container = document.querySelector('.alerts');
  
  let count = 1;

  button.addEventListener('click', () => {
    const alertDiv = document.createElement('div');
    alertDiv.classList.add('alert', 'alert-primary');
    alertDiv.textContent = `Alert ${count}`;
    
    container.prepend(alertDiv);
    count += 1;
  });
  // END
};