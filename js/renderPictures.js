// import { randomInt } from "./utils.js";

function renderPictures(arr){
  const templateFragment = document.querySelector('#picture').content;
  const picturesContainer = document.querySelector('.pictures');
  if(!templateFragment || !picturesContainer) return;

  const template = templateFragment.querySelector('.picture');
  const fragment = document.createDocumentFragment();

  arr.slice(0, arr.length).forEach((photoData) => {

    const photo = template.cloneNode(true);
    photo.querySelector('.picture__img').src = photoData.url;
    photo.querySelector('.picture__likes').textContent = photoData.likes ?? '';
    photo.querySelector('.picture__comments').textContent = (photoData.comments ?? []).length;

    fragment.appendChild(photo);
  })

  picturesContainer.appendChild(fragment);
}


export { renderPictures }
