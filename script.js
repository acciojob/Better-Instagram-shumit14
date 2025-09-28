//your code here
let dragged;

document.querySelectorAll('.draggable').forEach(div => {
  // When drag starts
  div.addEventListener('dragstart', (e) => {
    dragged = e.target;
    e.dataTransfer.effectAllowed = 'move';
  });

  // Allow dropping
  div.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  // Swap images when dropped
  div.addEventListener('drop', (e) => {
    e.preventDefault();
    if (dragged !== e.target) {
      let temp = dragged.style.backgroundImage;
      dragged.style.backgroundImage = e.target.style.backgroundImage;
      e.target.style.backgroundImage = temp;
    }
  });

  // Optional: Add a dragging visual effect
  div.addEventListener('dragenter', () => {
    div.style.transform = 'scale(1.05)';
  });
  div.addEventListener('dragleave', () => {
    div.style.transform = 'scale(1)';
  });
});
