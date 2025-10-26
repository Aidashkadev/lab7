import { validatePhone, validateIIN } from './validators.js';
const input = document.getElementById('gmail_input');
const button = document.getElementById('gmail_button');
const result = document.getElementById('gmail_result');

const gmailRegExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;


button.addEventListener('click', ()=>{
    const value = input.value.trim();
    if (gmailRegExp.test(value)){
        result.textContent = 'Почта верна';
        result.style.color = 'green';
    }else{
         result.textContent = 'Почта не верна';
         result.style.color = 'red';
    }
});

// Проверка ИИН
document.getElementById('iin_button').addEventListener('click', () => {
  const iin = document.getElementById('iin_input').value;
  const result = document.getElementById('iin_result');

  if (validateIIN(iin)) {
    result.textContent = "✅ ИИН корректен";
    result.style.color = "green";
  } else {
    result.textContent = "❌ Неверный ИИН";
    result.style.color = "red";
  }
});

// Проверка номера РФ
document.getElementById('phone_button').addEventListener('click', () => {
  const phone = document.getElementById('phone_input').value;
  const result = document.getElementById('phone_result');

  if (validatePhone(phone)) {
    result.textContent = "✅ Номер корректен";
    result.style.color = "green";
  } else {
    result.textContent = "❌ Неверный номер";
    result.style.color = "red";
  }
});
