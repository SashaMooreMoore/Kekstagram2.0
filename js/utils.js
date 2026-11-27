import { photoDescriptions } from "./data/photo.js";
import { userNames } from "./data/userNames.js";
import { userComments } from "./data/comments.js";

const AVATARS_COUNT = 6;
const PHOTOS_COUNT  = 6;
const PHOTOS_TOTAL  = 25;

const generateCommentId = createIdGenerator();
const generatePhotoId = createIdGenerator();


function randomInt(min, max) {
  if (!Number.isFinite(min) || !Number.isFinite(max)) {
    throw new TypeError('min и max должны быть конечными числами');
  }

  // Приводим границы к целым так, чтобы получить целочисленный диапазон
  min = Math.ceil(min);
  max = Math.floor(max);

  // Чтобы результат был положительным целым
  if (min < 0) {
    throw new RangeError('min не может быть отрицательным числом');
  }

  // Обратный диапазон: например, (10, 5)
  if (max < min) {
    throw new RangeError('Некорректный диапазон: max должен быть >= min');
  }

  // Нулевой диапазон: например, (5, 5) — случайного выбора нет
  if (max === min) {
    throw new RangeError('Диапазон равен нулю: нет случайного выбора');
  }

  return Math.floor(Math.random() * (max - min + 1)) + min;
}


/**
 * Проверяет, что длина строки не превышает максимальную.
 *
 * @param {string} str - проверяемая строка.
 * @param {number} maxLength - максимально допустимая длина (неотрицательное целое).
 * @returns {boolean} true, если str.length <= maxLength, иначе false.
 * @throws {TypeError} если str — не строка.
 * @throws {RangeError} если maxLength — не неотрицательное целое число.
 *
 * @example
 * isLengthValid('abc', 3);  // true
 * isLengthValid('abcd', 3); // false
 */
function isLengthValid(str, maxLength){
  // Проверяем тип первого аргумента
  if (typeof str !== 'string') throw new TypeError("Первый аргумент должен быть строкой");

  // Проверяем второй аргумент
  if (maxLength < 0 || !Number.isInteger(maxLength))
    throw new RangeError("Второй аргумент должен быть целым, неотрицательным числом");

  return str.length <= maxLength;
}

function createIdGenerator(){
  let lastGeneratedId = 0;

  return function(){
    lastGeneratedId += 1;

    return lastGeneratedId
  }
}


function commentGenerator(){
   const commentsArray = [];
   const count = randomInt(1, 20);

   for(let i = 0; i < count; i++){
    const commentObject = {};
    commentObject.id = generateCommentId();
    commentObject.avatar = `img/avatar-${randomInt(1, AVATARS_COUNT)}.svg`;
    commentObject.message = userComments[randomInt(0, userComments.length -1)];
    commentObject.name = userNames[randomInt(0, userNames.length -1)];

    commentsArray.push(commentObject);
   }

   return commentsArray;
}

function photoObjectsGenerator(){
  const objectsArray = [];
  for(let i = 0; i < PHOTOS_TOTAL; i++){
    const photoObject = {};
    photoObject.id = generatePhotoId();
    photoObject.url = `photos/${randomInt(1, PHOTOS_COUNT)}.jpg`;
    photoObject.description = photoDescriptions[randomInt(0, photoDescriptions.length -1)];
    photoObject.likes = randomInt(15, 200);
    photoObject.comments = commentGenerator();

    objectsArray.push(photoObject);
  }

  return objectsArray;
}

export { photoObjectsGenerator, randomInt }
