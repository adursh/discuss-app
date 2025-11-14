let questions = [];

const fullPage = document.querySelector("#fullPage");
const leftPanel = document.querySelector("#leftPanel");
const rightPanel = document.querySelector("#rightPanel");

const form = document.querySelector("#questionForm");
const subjectInput = document.querySelector("#subInput");
const quesInput = document.querySelector("#quesInput");

const quesList = document.querySelector("#quesList");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    createNewQues();
});

function createNewQues() {
    let question = {
        sub: subjectInput.value,
        ques: quesInput.value,
        ans: []
    };
    questions.push(question);
    console.log(questions);

    const div = document.createElement("div");
    div.classList.add('question');
    div.dataset.index = questions.length - 1;

    const subjectName = document.createElement("h2");
    subjectName.innerText = subjectInput.value;

    const questionName = document.createElement("p");
    questionName.innerText = quesInput.value;

    div.append(subjectName, questionName);
    quesList.append(div);

    subjectInput.value = '';
    quesInput.value = '';
}


quesList.addEventListener('click', (e) => {
    let clickedDiv = e.target.closest('.question');
    let index = clickedDiv.dataset.index;
    showQuestionInRight(questions[index]);
})


function showQuestionInRight(obj){
    form.hidden = true;
    rightPanel.innerHTML = `
    <div id="questionDivInRight">
        <h2>Question</h2>
        <h3>${obj.sub}</h3>
        <p>${obj.ques}</p>
        <!-- <button type="button" id="resolveBtn">Resolve</button> -->
    </div>

    <div id="responseDivRight">
        <h4>Response</h4>
        <ul id="responseList"></ul>
    </div>

    <form id="responseForm">
        <h3>Add Reponse</h3>
        <input type="text" id="responserName" placeholder="Enter Name"/><br/>
        <textarea rows="4" placeholder="Enter Comment" id="comment"></textarea><br/>
        <button type="submit" id="responseSubmitBtn">Submit</button>
    </form>
    `
    const responseForm = document.querySelector('#responseForm');
    responseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        createNewResponse(obj);
        updateResponses(obj);
    })
}

function createNewResponse(obj){
    let response = {
        name: document.querySelector('#responserName').value,
        comment: document.querySelector('#comment').textContent
    }
    obj.ans.push(response);
}


function updateResponses(obj){
    
}

