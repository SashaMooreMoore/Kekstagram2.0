import { randomInt } from "./utils.js";

const renderPicture = function(arr){
  const templateFragment = document.querySelector('#picture').content;
  const template = templateFragment.querySelector('.picture');
  const fragment = document.createDocumentFragment();
  const picturesContainer = document.querySelector('.pictures');

  for (let i = 0; i < 25; i++){

    // console.log(arr[i].comments.length)

    const photo = template.cloneNode(true);
    photo.querySelector('.picture__img').src = arr[i].url;
    photo.querySelector('.picture__likes').textContent = arr[i].likes;
    photo.querySelector('.picture__comments').textContent = arr[i].comments.length;

    fragment.appendChild(photo);
    picturesContainer.appendChild(fragment);

  }
}


export { renderPicture }
