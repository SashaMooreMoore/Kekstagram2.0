function randomInt(min, max) {
  if (!Number.isFinite(min) || !Number.isFinite(max)) {
    throw new TypeError('min и max должны быть конечными числами');
  }

  // Приводим границы к целым так, чтобы получить целочисленный диапазон
  min = Math.ceil(min);
  max = Math.floor(max);

  // Чтобы результат был положительным целым
  if (min < 1) {
    throw new RangeError('min должен быть >= 1, иначе нельзя гарантировать положительное число');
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
