let newElement = document.createElement('div');
newElement.classList.add("container");
newElement.style.display = 'flex';
newElement.style.flexDirection = 'column';
newElement.style.gap = '10px';

document.body.appendChild(newElement);

let newElement2 = document.createElement('img');
newElement2.id = 'wraper-element';
newElement2.setAttribute('src', './images.jpg');
newElement2.style.height = '200px';
newElement2.style.width = '400px';

newElement.appendChild(newElement2);

let newElement3 = document.createElement('button');
newElement3.id = 'alertButton';
newElement3.style.height = '50px';
newElement3.style.width = '100px';
newElement3.style.backgroundColor = 'yellow';
newElement3.style.cursor = 'pointer';
newElement3.textContent = "Press me";
newElement3.addEventListener('click', () => {
    alert("Hello there");
});

newElement.appendChild(newElement3);

