function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateVariantTask(baseTask) {
  const id = baseTask?.id || 1;
  const variantNum = randInt(100, 999);

  // Вариант 1: перевод из 10-й в 2-ю систему счисления
  if (id % 4 === 1) {
    const num = randInt(35, 250);
    const bin = num.toString(2);
    return {
      ...baseTask,
      title: `${baseTask.title} (Вариант №${variantNum})`,
      statement: `Переведите десятичное число ${num} в двоичную систему счисления.`,
      answer: { type: "text", value: bin },
      hint: `Последовательно делите число ${num} на 2 с остатком и запишите остатки снизу вверх.`,
      solution: `${num}₁₀ = ${bin}₂.`,
      media: [],
      image: undefined,
    };
  }

  // Вариант 2: перевод из 2-й в 10-ю систему счисления
  if (id % 4 === 2) {
    const num = randInt(40, 240);
    const bin = num.toString(2);
    return {
      ...baseTask,
      title: `${baseTask.title} (Вариант №${variantNum})`,
      statement: `Переведите двоичное число ${bin}₂ в десятичную систему счисления.`,
      answer: { type: "number", value: num, tolerance: 0 },
      hint: `Разложите число ${bin}₂ по степеням двойки справа налево, начиная с 2⁰.`,
      solution: `${bin}₂ = ${num}₁₀.`,
      media: [],
      image: undefined,
    };
  }

  // Вариант 3: перевод из 10-й в 16-ю систему счисления
  if (id % 4 === 3) {
    const num = randInt(60, 450);
    const hex = num.toString(16).toUpperCase();
    return {
      ...baseTask,
      title: `${baseTask.title} (Вариант №${variantNum})`,
      statement: `Переведите десятичное число ${num} в шестнадцатеричную систему счисления.`,
      answer: { type: "text", value: hex },
      hint: `Делите ${num} на 16 с остатком. Остатки 10–15 замените буквами A–F.`,
      solution: `${num}₁₀ = ${hex}₁₆.`,
      media: [],
      image: undefined,
    };
  }

  // Вариант 4: перевод из 8-й в 10-ю систему счисления
  const octNum = randInt(25, 180);
  const octStr = octNum.toString(8);
  return {
    ...baseTask,
    title: `${baseTask.title} (Вариант №${variantNum})`,
    statement: `Переведите восьмеричное число ${octStr}₈ в десятичную систему счисления.`,
    answer: { type: "number", value: octNum, tolerance: 0 },
    hint: `Умножьте каждую цифру числа ${octStr}₈ на соответствующую степень восьмёрки.`,
    solution: `${octStr}₈ = ${octNum}₁₀.`,
    media: [],
    image: undefined,
  };
}