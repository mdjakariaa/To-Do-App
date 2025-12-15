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
        // call changeImage function on clicking img 
        img.addEventListener('click', changeImage);
        
        
        const span = document.createElement('span');
        span.textContent = taskText;
        li.appendChild(span);
        // call lineThrough function on clicking img 
        img.addEventListener('click', () => lineThrough(span));

        
        const deleteButton = document.createElement('span');
        deleteButton.textContent = "\u00D7"; // Unicode for multiplication sign (×)
        deleteButton.classList.add('delete-btn');
        li.appendChild(deleteButton);
        // call delButton function on clicking deleteButton
        deleteButton.addEventListener('click', () => delButton(li));

        taskList.appendChild(li);
        taskInput.value = '';
    }

});

function changeImage(e) {
    const img = e.target;
    if (img.src.includes('unchecked.png')) {
        img.src = 'images/checked.png';
        img.alt = 'task checkbox checked';
    } else {
        img.src = 'images/unchecked.png';
        img.alt = 'task checkbox unchecked';
    }
}

function lineThrough(span) {
    span.classList.toggle('line-through');
}

function delButton(li) {
    taskList.removeChild(li);
}