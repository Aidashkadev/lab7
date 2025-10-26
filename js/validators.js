// Проверка номера РФ (например, +7 999 123-45-67)
export function validatePhone(phone) {
  const regex = /^(\+7|8)?[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;
  return regex.test(phone.trim());
}

// Проверка ИИН (Казахстан / Кыргызстан)
export function validateIIN(iin) {
  // 12 цифр, первая — не 0
  const regex = /^[1-9]\d{11}$/;
  return regex.test(iin.trim());
}
