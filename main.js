


const toolsRow = document.querySelector('.tools-row');

let scrollAmount = 0;

setInterval(() => {
  toolsRow.scrollBy({ left: 1, behavior: 'smooth' });
}, 30);


