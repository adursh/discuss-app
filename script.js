const fullPage = document.querySelector('#fullPage');
const leftPanel = document.querySelector('#leftPanel');
const rightPanel = document.querySelector('#rightPanel');

const form = document.querySelector('#questionForm');
const subjectInput = document.querySelector('#subInput');
const quesInput = document.querySelector('#quesInput');

const quesList = document.querySelector('#quesList');


form.addEventListener('submit', (e) => {
    if(e.key == 'Enter' && e.key != 'shiftEnter'){
        e.preventDefault();
        console.log('something');
        createNewQues(); 
    }
})

function createNewQues() {
    const div = document.createElement('div');
    // div.classList.add('question');

    const subjectName = document.createElement('h2');
    subjectName.innerText = subjectInput.value;

    const questionName = document.createElement('p');
    questionName.innerText = quesInput.value;

    div.append(subjectName, questionName);
    quesList.append(div);
}
