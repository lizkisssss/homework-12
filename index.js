new CountdownTimer({
            selector: '#timer-1',
            targetDate: new Date('Jul 17, 2019'), 
        });

        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + 30);

        new CountdownTimer({
            selector: '#timer-2',
            targetDate: futureDate, 
        });

class CountdownTimer {
    /**
     * @param {object} settings 
     * @param {string} settings.selector 
     * @param {Date} settings.targetDate 
     */
    constructor({ selector, targetDate }) {
        this.targetDate = targetDate;
        this.refs = this.getRefs(selector);
        this.intervalId = null;

        this.updateClock();
        
        this.start();
    }

    /**
     * @param {string} selector 
     * @returns {object} 
     */
    getRefs(selector) {
        const container = document.querySelector(selector);
        if (!container) {
            console.error(`Контейнер з селектором ${selector} не знайдено.`);
            return {};
        }

        return {
            container,
            days: container.querySelector('[data-value="days"]'),
            hours: container.querySelector('[data-value="hours"]'),
            mins: container.querySelector('[data-value="mins"]'),
            secs: container.querySelector('[data-value="secs"]'),
        };
    }

    start() {
        this.intervalId = setInterval(() => {
            this.updateClock();
        }, 1000);
    }

    updateClock() {
        const currentTime = Date.now();
        const time = this.targetDate.getTime() - currentTime;

        if (time <= 0) {
            clearInterval(this.intervalId);
            this.updateTimerFields(0, 0, 0, 0);
            this.refs.container.innerHTML = `<span class="finished">⏰ Зворотний відлік завершено!</span>`;
            return;
        }

        const { days, hours, mins, secs } = this.getTimeComponents(time);
        this.updateTimerFields(days, hours, mins, secs);
    }

    /**
     * @param {number} time 
     * @returns {object} 
     */
    getTimeComponents(time) {
        const days = Math.floor(time / (1000 * 60 * 60 * 24));
        const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((time % (1000 * 60)) / 1000);

        return { days, hours, mins, secs };
    }

    /**
     * @param {number} value 
     * @returns {string} 
     */
    pad(value) {
        return String(value).padStart(2, '0');
    }

    updateTimerFields(days, hours, mins, secs) {
        if (this.refs.days) this.refs.days.textContent = days;
        if (this.refs.hours) this.refs.hours.textContent = this.pad(hours);
        if (this.refs.mins) this.refs.mins.textContent = this.pad(mins);
        if (this.refs.secs) this.refs.secs.textContent = this.pad(secs);
    }
}