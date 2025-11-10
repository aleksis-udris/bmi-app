const input = document.getElementById('input');
const clearHistoryButton = document.getElementById('clear-history');

clearHistoryButton.addEventListener('click', () => {
    clearHistory();
});

let idCounter = 0;
let historyArray = [];

input.addEventListener('submit', (e) => {
    
    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;
    const output = document.getElementById('output');

    const bmi = weight / ((height) ** 2);

    historyArray.push({
        'time': new Date().toLocaleString(),
        'height': height,
        'weight': weight,
        'category': category(bmi),
        'bmi': bmi.toFixed(2),
        'id': idCounter++,
    })

    if (bmi < 40) {
        output.textContent = 'Your BMI is ' + bmi.toFixed(2) + 'kg/m\u00B2 which is considered ' + category(bmi) + '.';
    } else {
        output.textContent = 'Your BMI is ' + bmi.toFixed(2) + '. ' + category(bmi);
    }
    

    updateHistory();
    e.preventDefault();
});

window.addEventListener('beforeunload', () => {
    localStorage.setItem('history', JSON.stringify(historyArray));
    localStorage.setItem('idCounter', idCounter.toString());
});

window.addEventListener('load', () => {
    const historyList = document.getElementById('history-list');
    const storedHistory = JSON.parse(localStorage.getItem('history'));
    const storedIdCounter = localStorage.getItem('idCounter');
    if (storedIdCounter) {
        idCounter = Number(storedIdCounter);
    }

    if (storedHistory) {
        historyArray = storedHistory;
        historyArray.forEach(entry => {
            const historyField = document.createElement('li');

            historyField.innerHTML = entryStructure(entry) + deleteButtonStructure(entry);

            historyList.appendChild(historyField);

            const deleteButton = document.getElementById('delete' + entry.id);
            
            deleteButton.addEventListener('click', () => {
                historyArray = historyArray.filter(e => e !== entry);
                updateHistory();
            });
        });
    }
});

function updateHistory() {
    const historyList = document.getElementById('history-list');
    historyList.innerHTML = '';
    historyArray.forEach(entry => {
        const historyField = document.createElement('li');

        historyField.innerHTML = entryStructure(entry) + deleteButtonStructure(entry);

        historyList.appendChild(historyField);

        const deleteButton = document.getElementById('delete' + entry.id);
            
        deleteButton.addEventListener('click', () => {
            historyArray = historyArray.filter(e => e !== entry);
            updateHistory();
        });
        historyList.appendChild(historyField);
    });
}

function entryStructure(entry) {
    return '<p>' + entry.id + '| ' + entry.time + ' | Height: ' + entry.height + 'm | Weight: ' + entry.weight + 'kg | BMI: ' + entry.bmi + 'kg/m\u00B2 | ' + entry.category + '</p>';
}

function deleteButtonStructure(entry) {
    return '<button id="delete' + entry.id + '" class="btn btn-danger">' + 'Delete Entry' + '</button>';
}

function clearHistory() {
    historyArray = [];
    idCounter = 0;
    updateHistory();
}

function category(bmi) {
    if (bmi > 0 && bmi < 18.5) {
        return 'Underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
        return 'Normal weight';
    } else if (bmi >= 25 && bmi < 30) {
        return 'Overweight';
    } else if (bmi >= 30 && bmi < 40) {
        return 'Obesity';
    } else if (bmi >= 40) {
        return Rachel;
    }
    else {
        return 'Not Possible'
    }
}

const Rachel = "This is for rachel you big fat white nasty smelling fat bitch why you took me off the mfucking schedule wit yo triflin dirty white racist ass you big fat bitch oompa loompa body ass bitch I’m comin up there and im gonna beat the fuck out of you bitch and don\’t even call the police cause imma come up there unexpected and wait on yo motherfuckin ass bitch I'm coming to beat the fuck outta you bitch cause you did that on purpose with ur urgery racist white ass bean head bitch watch I\'m coming up there to fuck you up bitch I know what kinda car you drive. I\'m gonna wait on you and I\'m gonna beat yo ass bitch cause imma show you not to play with jasmine collins money bitch that\'s the first thing you did and bitch you got me fucked up cause bitch I told you what the fuck was goin on you white motherfuckas hate to see black people doing good or doing anything for themselves ugly fat white bitch watch I\'m telling you I\'m coming up there to beat yo motherfucking ass bean head white smelling wet dog smellin ass bitch watch I come and fuck you up cause you got me fucked up gon sit up there and try to do that urgery ass shit bitch you urgery the first day I came up there talking about the bitch that had on pajamas but you had 10 dollar ass Jean\'s on dirty dusty white bitch sitting behind that counter smelling like cheese stinky fat white ass bitch and you gon try and not answer this phone I\'m going to fuck you up and you betta remember to run when you see me cause I\'m going to fuck you up bitch wanna sit up here and play with me about my motherfucking money wanna play about my money bitch you gon sit up there and try to do that bitch little do you know I know enough people watch I\'m coming to fuck you up I promise you that I promise I\'m coming to fuck you up you fat stinky white bitch bean head yellow yuck mouth nasty mouth ass bitch you stink you smell like fucking cheese and you got that trifling ass attitude imma beat that -attitude up out you bitch you treat everybody like that all these black people that you do like that you in the wrong position you trifling ass racist ass bitch that\'s why dont nobody fuck with you cause you trifling and racist bitch gon sit up there and did all that shit and I told you what the fuck goin on gon tell me I worked at the motherfucking job when I\'m telling you I didnt now bitch why the fuck would I lie about some shit like that watch I\'m finna come up there and beat yo motherfucking ass you betta not get out that car bitch.";