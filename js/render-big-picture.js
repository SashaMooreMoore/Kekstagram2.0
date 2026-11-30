import { renderComments } from "./render-comment.js";


function renderBigPicture (photoData, container){
  container.addEventListener('click', (evt) => {
    document.querySelector('body').classList.add('modal-open');

    const id = Number(evt.target.closest('.picture').dataset.id);
    const photoObject = photoData.filter(p => id === p.id)[0];
    const bigPicture = document.querySelector('.big-picture');
    const likesCount = bigPicture.querySelector('.likes-count');
    const commentsCount = bigPicture.querySelector('.comments-count');
    const socialCaption = bigPicture.querySelector('.social__caption');

    socialCaption.textContent = photoObject.description;
    likesCount.textContent = photoObject.likes;
    commentsCount.textContent = photoObject.comments.length;

    const img = bigPicture.querySelector('img');
    const url = photoObject.url;
    const socialComments = bigPicture.querySelector('.social__comments');

    img.src = url;
    bigPicture.classList.remove('hidden');
    document.querySelector('.social__comment-count').classList.add('hidden');
    document.querySelector('.comments-loader').classList.add('hidden');

    renderComments(photoObject, socialComments)


    const buttonX = bigPicture.querySelector('.big-picture__cancel');

    buttonX.addEventListener('click', () => {
      bigPicture.classList.add('hidden');
      document.querySelector('body').classList.remove('modal-open');
    });

    document.addEventListener('keydown', (evt) => {
      if(evt.key === 'Escape') {
        bigPicture.classList.add('hidden')
        document.querySelector('body').classList.remove('modal-open');
      };
    })
  })
}


export { renderBigPicture }
