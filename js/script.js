'use strict';

class HistoryTracker {
    constructor() {
        this.historyList = [];

        window.addEventListener('popstate', (event) => {
            console.log('Відбулась подія (натискання кнопки "Назад")');
            console.log('поточна історія URL: ', this.historyList);

            if(event.state && event.state.url){
                console.log('поточний URL зі станом state: ', event.state.url);
            }
        })
    }

    push(url){
        this.historyList.push(url);
        history.pushState({url}, '', url);
    }

    back(){
        history.back();
    }
}

const tracker = new HistoryTracker();
console.log('список історії URL ', tracker.historyList)

tracker.push('/home');
tracker.push('/about');
tracker.push('/prices');
tracker.push('/contacts');

tracker.back();
tracker.back();