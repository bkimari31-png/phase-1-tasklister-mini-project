document.addEventListener("DOMContentLoaded", () => {
 
  const form = document.querySelector('#create-task-form');
  const taskList = document.querySelector('#tasks');
  const taskInputField = document.querySelector('#new-task-description'); 

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const taskInput = taskInputField.value; 
    buildToDo(taskInput);
    form.reset();
  });

  function buildToDo(task) {
    const li = document.createElement('li');
    li.textContent = task;
    taskList.appendChild(li);
  }

});
