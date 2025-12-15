const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-button');
const taskList = document.querySelector('.tasks ul');

function main() {
    showData(); // load tasks on page reload

    addButton.addEventListener('click', addTask);

    //Event Delegation
    taskList.addEventListener('click', handleTaskClick);
}

// First the tasks are added to the list
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    const li = document.createElement('li');
    li.classList.add('li-style');

    li.innerHTML = `
        <img src="images/unchecked.png" class="unchecked-style">
        <span>${taskText}</span>
        <span class="delete-btn">&times;</span>
    `;

    taskList.appendChild(li);
    taskInput.value = '';

    saveData();
}

// Then the tasks are modified or deleted from the list by clicking
function handleTaskClick(e) {
    const target = e.target;

    //Checkbox click
    if (target.tagName === 'IMG') {
        // tagName, Returns the HTML tag name in UPPERCASE,
        // so the 'img' element will be considered as 'IMG'
        target.src = target.src.includes('unchecked.png')
            ? 'images/checked.png'
            : 'images/unchecked.png';
        //Ternary Operator: (condition ? value_if_true : value_if_false)

        target.nextElementSibling.classList.toggle('line-through');
        saveData();
    }

    //Delete button click
    if (target.classList.contains('delete-btn')) {
        target.parentElement.remove();
        saveData();
    }
}

function saveData() {
    localStorage.setItem('data', taskList.innerHTML);
}

function showData() {
    taskList.innerHTML = localStorage.getItem('data');
}

main();
