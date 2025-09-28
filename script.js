let dragged;

document.querySelectorAll('.draggable').forEach(div => {

  // When dragging starts
  div.addEventListener('dragstart', (e) => {
    dragged = e.target;
    e.dataTransfer.effectAllowed = 'move';
  });

  // Allow dropping
  div.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  // Optional visual feedback
  div.addEventListener('dragenter', (e) => {
    if (e.target !== dragged) {
      e.target.classList.add('drag-over');
    }
  });
  div.addEventListener('dragleave', (e) => {
    e.target.classList.remove('drag-over');
  });

  // Swap background images on drop
  div.addEventListener('drop', (e) => {
    e.preventDefault();
    if (dragged !== e.target) {
      let temp = dragged.style.backgroundImage;
      dragged.style.backgroundImage = e.target.style.backgroundImage;
      e.target.style.backgroundImage = temp;
    }
    e.target.classList.remove('drag-over');
  });
});
