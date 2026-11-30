
function renderComments (commentData, container){
  const templateFragment = document.querySelector('#comment').content;
  if (!templateFragment || !container) return;


  const template = templateFragment.querySelector('.social__comment');
  if (!template) return;

  container.replaceChildren();
  
  const fragment = document.createDocumentFragment();

  const commentsArr = commentData.comments ?? [];

  for(const com of commentsArr){
    const comment = template.cloneNode(true);
    const img = comment.querySelector('img');
    const message = comment.querySelector('p');

    img.src = com.avatar;
    img.alt = com.name ?? '';
    message.textContent = com.message ?? '';

    fragment.appendChild(comment);
  }

  container.appendChild(fragment);

}


export { renderComments }
