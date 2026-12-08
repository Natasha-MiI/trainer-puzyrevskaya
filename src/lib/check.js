"use strict";

//Приводит ввод ученика к числу: убирает пробелы, понимает запятую как десятичный разделитель.
export function parseAnswer(input) {
    if (input === null || input === undefined) return NaN;
    const normalized = String(input)
        .trim()
        .replace(/\s+/g, "")
        .replace(",", ".");
    return Number(normalized);
}

// Проверка числового ответа с относительным допуском.
export function checkNumeric(input, expected, tolerance = 0.01) {
    const value = parseAnswer(input);
    if (Number.isNaN(value)) return { ok: false, reason: "not-a-number" };
    const limit = expected === 0 ? tolerance : Math.abs(expected) * tolerance;
    const ok = Math.abs(value - expected) <= limit;
    return { ok, reason: ok ? "correct" : "wrong", value };
}

// Проверка текстового ответа: регистр и лишние пробелы не важны.
export function checkText(input, expected) {
    const norm = (value) => {
        let text = String(value).trim().toLowerCase().replace(/\s+/g, " ");

        // Для записи чисел допускаем запятую вместо точки:
        // например, 11111001,111 и 11111001.111 считаются одинаковыми.
        const compactNumber = /^[0-9a-f]+[.,][0-9a-f]+$/i;
        if (compactNumber.test(text)) {
            text = text.replace(",", ".");
        }

        return text;
    };

    const ok = norm(input) === norm(expected);
    return { ok, reason: ok ? "correct" : "wrong" };
}

// Проверка ответа в системе счисления с основанием radix. Убирает пробелы, переводит в нижний регистр, проверяет посимвольно.
export function checkRadix(input, expected, radix) {
    if (input === null || input === undefined) return { ok: false, reason: "empty" };

    const normInput = String(input).trim().replace(/\s+/g, "").toLowerCase();
    const normExpected = String(expected).trim().replace(/\s+/g, "").toLowerCase();

    if (normInput === "") return { ok: false, reason: "empty" };

    // Проверка, что введены корректные символы для этой системы
    const validChars = "0123456789abcdefghijklmnopqrstuvwxyz".slice(0, radix);
    for (let char of normInput) {
        if (!validChars.includes(char)) {
            return { ok: false, reason: "invalid-char" };
        }
    }

    const ok = normInput === normExpected;
    return { ok, reason: ok ? "correct" : "wrong" };
}

// Проверка перевода числа в десятичную систему.
export function checkDecimalConversion(input, expected) {
    return checkNumeric(input, expected, 0.0001);
}