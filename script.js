const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-button');
const taskList = document.querySelector('.tasks ul');

addButton.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if(taskText === '') {
        alert('Please enter a task!');
    }
    else if (taskText !== '') {
        // first create li element than append img, text, delete button to it
        // then append li to ul element on HTML page
        const li = document.createElement('li');
        li.classList.add('li-style');
        
        const img = document.createElement('img');
        img.src = 'images/unchecked.png';
        img.alt = 'task checkbox';
        img.classList.add('unchecked-style');
        li.appendChild(img);
        
        const span = document.createElement('span');
        span.textContent = taskText;
        li.appendChild(span);

        const deleteButton = document.createElement('span');
        deleteButton.textContent = "\u00D7"; // Unicode for multiplication sign (×)
        deleteButton.classList.add('delete-btn');
        li.appendChild(deleteButton);

        taskList.appendChild(li);
        taskInput.value = '';
    }

});