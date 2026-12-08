const TASKS = [
  {
    id: 1,
    subject: "informatics",
    topic: "Перевод в десятичную",
    level: 1,
    title: "Перевод в десятичную систему",
    statement: "Переведите число 1110101₂ в десятичную систему счисления.",
    answer: { value: 117, unit: "", tolerance: 0 },
    hint: "Распишите число как сумму разрядных слагаемых по степеням 2.",
    solution: "1·64 + 1·32 + 1·16 + 0·8 + 1·4 + 0·2 + 1·1 = 117.",
    media: [
      {
        type: "image",
        place: "statement",
        src: "img/правила.jpg", // Убедись, что эта папка img лежит в public
        alt: "Правила перевода чисел между системами счисления",
        width: 400,
        height: 300,
        loading: "lazy",
        caption: "Рис. 1. Правила перевода чисел"
      },
      {
        type: "video",
        place: "solution",
        src: "video/demo.mp4",
        mime: "video/mp4",
        controls: true,
        width: 640,
        poster: "img/preview.jpg",
        preload: "metadata",
        track: {
          src: "video/demo.vtt",
          kind: "subtitles",
          srclang: "ru",
          label: "Русские субтитры",
          default: true
        },
        fallbackText: "Ваш браузер не поддерживает видео.",
        downloadLink: true,
        caption: "Видеоразбор задачи 1"
      }
    ]
  },
  {
    id: 2,
    subject: "informatics",
    topic: "Перевод в шестнадцатеричную",
    level: 1,
    title: "Перевод в шестнадцатеричную систему",
    statement: "Переведите число 345₁₀ в шестнадцатеричную систему счисления.",
    answer: { value: "159", unit: "", tolerance: 0, type: "text" },
    hint: "Делите число на 16; остатки 10–15 обозначаются буквами A–F.",
    solution: "345 ÷ 16 = 21 (ост. 9), 21 ÷ 16 = 1 (ост. 5), 1 ÷ 16 = 0 (ост. 1). Ответ: 159.",
    media: [
      {
        type: "audio",
        place: "statement",
        src: "video/audio.mp3",
        mime: "audio/mpeg",
        controls: true,
        fallbackText: "Ваш браузер не поддерживает аудио.",
        caption: "Аудио к задаче 2"
      },
      {
        type: "image",
        place: "statement",
        src: "img/infographic.png",
        alt: "Инфографика: основы систем счисления",
        width: 400,
        height: 300,
        loading: "lazy",
        caption: "Рис. 2. Шпаргалка по системам счисления"
      }
    ]
  },
  {
    id: 3,
    subject: "informatics",
    topic: "Перевод из восьмеричной в двоичную",
    level: 2,
    title: "Перевод из восьмеричной в двоичную",
    statement: "Переведите число 5612₈ в двоичную систему счисления.",
    answer: { value: "101110001010", unit: "", tolerance: 0, type: "text" },
    hint: "Каждой восьмеричной цифре соответствует группа из трёх двоичных цифр.",
    solution: "5→101, 6→110, 1→001, 2→010. Соединяем: 101110001010.",
    media: [
      {
        type: "picture",
        place: "statement",
        sources: [
          { media: "(max-width: 600px)", srcset: "img/table-small.png" },
          { srcset: "img/triade.webp", type: "image/webp" }
        ],
        src: "img/triads.jpg",
        alt: "Таблица триад для перевода чисел",
        width: 450,
        height: 250,
        loading: "lazy",
        caption: "Рис. 3. Таблица триад"
      }
    ]
  },
  {
    id: 4,
    subject: "informatics",
    topic: "Сложение в двоичной",
    level: 3,
    title: "Сложение в двоичной системе",
    statement: "Выполните сложение: 101101,101₂ + 11001100,01₂.",
    answer: { value: "11111001.111", unit: "", tolerance: 0, type: "text" },
    hint: "Складывайте поразрядно справа налево, помните: 1 + 1 = 10₂.",
    solution: "00101101,101 + 11001100,010 = 11111001,111.",
    media: []
  },
  {
    id: 5,
    subject: "informatics",
    topic: "Вычитание в шестнадцатеричной",
    level: 3,
    title: "Вычитание в шестнадцатеричной системе",
    statement: "Выполните вычитание: 3CA,8₁₆ − 65,2C₁₆.",
    answer: { value: "365.54", unit: "", tolerance: 0, type: "text" },
    hint: "При вычитании «занимайте» 16 из старшего разряда.",
    solution: "3CA,80 - 65,2C = 365,54.",
    media: [
      {
        type: "image",
        place: "statement",
        src: "img/table.png",
        alt: "Таблица перевода чисел в разные системы счисления",
        width: 450,
        height: 350,
        loading: "lazy",
        caption: "Рис. 4. Таблица систем счисления"
      }
    ]
  },
  {
    id: 6,
    subject: "informatics",
    topic: "Перевод между системами",
    level: 2,
    title: "Перевод между системами счисления",
    statement: "Переведите число 5612₈ в шестнадцатеричную систему через двоичную.",
    answer: { value: "B8A", unit: "", tolerance: 0, type: "text" },
    hint: "Сначала переведите в двоичную (по триадам), затем разбейте на тетрады.",
    solution: "5612₈ = 101110001010₂ = B8A₁₆.",
    media: [
      {
        type: "image",
        place: "statement",
        src: "img/triads.jpg",
        alt: "Таблица триад для перевода между системами счисления",
        width: 450,
        height: 250,
        loading: "lazy",
        caption: "Рис. 5. Таблица триад"
      },
      {
        type: "image",
        place: "hint",
        src: "img/svg-scheme.svg",
        alt: "Схема перевода числа 5612 из восьмеричной системы в шестнадцатеричную через двоичную",
        width: 450,
        height: 120,
        caption: "Схема 2. Перевод числа между системами счисления"
      }
    ]
  },
  {
    id: 7,
    subject: "informatics",
    topic: "Сложение в разных системах",
    level: 3,
    title: "Сложение чисел в разных системах",
    statement: "Выполните сложение: 1011001,11₂ + 2F,31₁₆. Ответ в 16-ричной.",
    answer: { value: "88.F1", unit: "", tolerance: 0, type: "text" },
    hint: "Приведите оба числа к одной системе счисления.",
    solution: "1011001,11₂ = 59,C₁₆. 59,C + 2F,31 = 88,F1.",
    media: []
  },
  {
    id: 8,
    subject: "informatics",
    topic: "Перевод в десятичную",
    level: 1,
    title: "Перевод из двоичной в десятичную",
    statement: "Переведите 1011₂ в десятичную систему.",
    answer: { value: 11, unit: "", tolerance: 0 },
    hint: "Сложите степени двойки.",
    solution: "8 + 0 + 2 + 1 = 11.",
    media: []
  },
  {
    id: 9,
    subject: "informatics",
    topic: "Перевод в шестнадцатеричную",
    level: 1,
    title: "Перевод в шестнадцатеричную",
    statement: "Переведите 255₁₀ в шестнадцатеричную систему.",
    answer: { value: "FF", unit: "", tolerance: 0, type: "text" },
    hint: "255 = 15·16 + 15.",
    solution: "255₁₀ = FF₁₆.",
    media: []
  },
  {
    id: 10,
    subject: "informatics",
    topic: "Перевод в десятичную",
    level: 2,
    title: "Перевод из восьмеричной в десятичную",
    statement: "Переведите 37₈ в десятичную систему.",
    answer: { value: 31, unit: "", tolerance: 0 },
    hint: "3·8 + 7.",
    solution: "24 + 7 = 31.",
    media: []
  },
  {
    id: 11,
    subject: "informatics",
    topic: "Сложение в двоичной",
    level: 2,
    title: "Сложение в двоичной",
    statement: "Выполните сложение: 1101₂ + 1011₂.",
    answer: { value: "11000", unit: "", tolerance: 0, type: "text" },
    hint: "1 + 1 = 10₂.",
    solution: "1101 + 1011 = 11000₂.",
    media: []
  },
  {
    id: 12,
    subject: "informatics",
    topic: "Перевод между системами",
    level: 1,
    title: "Перевод из двоичной в восьмеричную",
    statement: "Переведите 101110₂ в восьмеричную систему.",
    answer: { value: "56", unit: "", tolerance: 0, type: "text" },
    hint: "Разбейте на триады справа налево.",
    solution: "101 110 = 56₈.",
    media: []
  }
];

export default TASKS;