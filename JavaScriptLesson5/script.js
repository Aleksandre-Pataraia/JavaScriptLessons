let newElement = document.createElement('div');
newElement.classList.add("container");
newElement.id = 'wraper';

document.body.appendChild(newElement);

let newElement2 = document.createElement('img');
newElement2.id = 'mainImage';
newElement2.src = './images.jpg';
newElement2.style.alignContent = 'center';
newElement2.style.height = 'auto';
newElement2.style.width = 'auto';

newElement.appendchild(newElement2);
