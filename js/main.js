const preparationButton = document.querySelector('#show-preparation');
const preparationDialog = document.querySelector('#preparation');

preparationButton.addEventListener('click', () => {
  preparationDialog.showModal();
});
