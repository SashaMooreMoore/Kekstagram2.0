import { randomInt } from "./utils.js";

const renderPicture = function(){
  const templateFragment = document.querySelector('#picture').content;
  const template = templateFragment.querySelector('.picture');
  const fragment = document.createDocumentFragment();
  const picturesContainer = document.querySelector('.pictures');

  for (let i = 1; i < 26; i++){

    const photo = template.cloneNode(true);
    photo.querySelector('.picture__img').src = `/Kekstagram2.0/photos/${i}.jpg`;
    photo.querySelector('.picture__likes').textContent = randomInt(0, 1000);
    photo.querySelector('.picture__likes').textContent = randomInt(0, 30);

    fragment.appendChild(photo);
    picturesContainer.appendChild(fragment);

  }
}


export { renderPicture }
