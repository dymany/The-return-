const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds'); 
const titleEl = document.getElementById('title');

const countdown = () => {
    const countDate = new Date('september 5, 2026 23:59:59').getTime();
    const now = new Date().getTime();
    const gap = countDate - now;

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const textDay = Math.floor(gap / day);
    const textHour = Math.floor((gap % day) / hour);
    const textMinute = Math.floor((gap % hour) / minute);
    const textSecond = Math.floor((gap % minute) / second);

    daysEl.innerText = textDay;
    hoursEl.innerText = textHour;
    minutesEl.innerText = textMinute;
    secondsEl.innerText = textSecond;

    if (gap < 0) {
        clearInterval(countdownInterval);
        titleEl.innerText = 'Countdown Finished!';
        daysEl.innerText = '00';
        hoursEl.innerText = '00';
        minutesEl.innerText = '00';
        secondsEl.innerText = '00';
    }
};

const countdownInterval = setInterval(countdown, 1000); 