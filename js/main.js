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

console.log(randomInt(1,1000))
