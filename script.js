// Завдання 1

// Створити таймер, який буде починати відлік з 1 години та зменшувати час кожну хвилину. 
// При досягненні 30 хвилин, таймер повинен відправляти повідомлення екран про те, що залишилось менше половини часу.

//  let minutes = 60; 

//     function updateTimer() {
//       minutes--;


//       document.getElementById("timer").textContent = minutes + ":00";

//       if (minutes === 29) {
//         alert("Less than a half!");
//       }

//       if (minutes === 0) {
//         clearInterval(timerInterval);
//         alert("Timed out!");
//       }
//     }

//     let timerInterval = setInterval(updateTimer, 60000); 
// Якщо треба перевірити як воно працює можна змінити з 60000 на 600

// Завдання 2

// Створити таймер, який буде починати відлік з 30 секунд та зменшувати час кожну мілісекунду. 
// При досягненні 10 секунд, таймер повинен відтворювати якусь анімацію, а при досягненні 0 секунд — виконувати певну дію,
//  наприклад, робити кнопку почати знову активною.


 let totalMs = 30000; // 30 секунд у мс
    let timerInterval;

    function startTimer() {
      totalMs = 30000; // скидаємо на 30 сек
      document.getElementById("startBtn").disabled = true;
      updateTimer();

      timerInterval = setInterval(updateTimer, 1); // оновлюємо щомілісекунди
    }

    function updateTimer() {
      totalMs--;

      // обчислюємо секунди та мілісекунди
      let seconds = Math.floor(totalMs / 1000);
      let milliseconds = totalMs % 1000;

      // форматуємо мс у вигляді 000, 001, ..., 999
      let msText;
      if (milliseconds < 10) {
        msText = "00" + milliseconds;
      } else if (milliseconds < 100) {
        msText = "0" + milliseconds;
      } else {
        msText = milliseconds;
      }

      // виводимо на екран
      document.getElementById("timer").textContent = seconds + "." + msText;

      // подія на 10 секундах
      if (totalMs === 10000) {
        alert("Залишилось 10 секунд!");
      }

      // кінець таймера
      if (totalMs <= 0) {
        clearInterval(timerInterval);
        alert("Час вийшов!");
        document.getElementById("startBtn").disabled = false;
      }
    }

    document.getElementById("startBtn").addEventListener("click", startTimer);

