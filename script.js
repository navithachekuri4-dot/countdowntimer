

   const secondsInput = document.getElementById('seconds');
   const startButton = document.getElementById('start');
   const countdownDisplay = document.getElementById('countdown');
   const statusDisplay = document.getElementById('status');
   const progressCircle = document.getElementById('progress-circle');

   let countdownInterval;
   let remainingTime;
   let totalTime;

   // Progress ring setup
   const radius = 80;
   const circumference = 2 * Math.PI * radius;

   progressCircle.style.strokeDasharray = circumference;
   progressCircle.style.strokeDashoffset = 0;

   function setProgress(fraction) {
       // fraction between 0 and 1
       const offset = circumference * (1 - fraction);
       progressCircle.style.strokeDashoffset = offset;
   }

   function playBeep() {
       const audioContext = new (window.AudioContext || window.webkitAudioContext)();
       const oscillator = audioContext.createOscillator();
       const gainNode = audioContext.createGain();

       oscillator.connect(gainNode);
       gainNode.connect(audioContext.destination);

       oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
       gainNode.gain.setValueAtTime(0.25, audioContext.currentTime);

       oscillator.start(audioContext.currentTime);
       oscillator.stop(audioContext.currentTime + 0.2);
   }

   function showNotification() {
       if ('Notification' in window) {
           if (Notification.permission === 'granted') {
               new Notification('Timer Complete');
           } else if (Notification.permission !== 'denied') {
               Notification.requestPermission().then(permission => {
                   if (permission === 'granted') {
                       new Notification('Timer Complete');
                   }
               });
           }
       }
   }

   function startCountdown(seconds) {
       totalTime = seconds;
       remainingTime = seconds;

       countdownDisplay.textContent = remainingTime;
       statusDisplay.textContent = 'Running...';
       setProgress(1); // full circle at start

       countdownInterval = setInterval(() => {
           remainingTime--;
           countdownDisplay.textContent = remainingTime;

           const fraction = Math.max(remainingTime / totalTime, 0);
           setProgress(fraction);

           if (remainingTime <= 0) {
               clearInterval(countdownInterval);
               countdownDisplay.textContent = '0';
               statusDisplay.textContent = 'Completed';
               setProgress(0);
               playBeep();
               showNotification();
           }
       }, 1000);
   }

   startButton.addEventListener('click', () => {
       const seconds = parseInt(secondsInput.value);
       if (isNaN(seconds) || seconds <= 0) {
           statusDisplay.textContent = 'Enter a valid number.';
           return;
       }

       if (countdownInterval) clearInterval(countdownInterval);

       startCountdown(seconds);
   });

