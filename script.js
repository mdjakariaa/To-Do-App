const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-button');
const taskList = document.querySelector('.tasks ul');

addButton.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        const li = document.createElement('li');
        li.textContent = taskText;
        li.classList.add('li-style');
        taskList.appendChild(li);
        taskInput.value = '';
    }

});