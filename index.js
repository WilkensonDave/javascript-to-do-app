"use strict"

const form = document.getElementById("form")
const date = document.querySelector(".date-now");
const userInput = document.getElementById("inputel");
const addButton = document.querySelector(".fa-plus");
const todoContainer = document.querySelector(".display-todos");
const filterItems = document.querySelector(".filter-todo");
const buttonClear = document.querySelector(".btn");
let numberTodos = document.querySelector(".total-todos");

let listTodo = JSON.parse(localStorage.getItem("todos")) || []
let currentFilter = "all"
const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 
    'Thursday', 'Friday', 'Saturday'];
const months = ["January", "February", "March", "April", "May", "June", "July", 
    "August", "September", "October", "November", "December"];

function displayDate(){
    let dateNow = new Date();
    date.textContent = `${daysOfWeek[dateNow.getDay()]}, 
    ${months[dateNow.getMonth()]} ${dateNow.getDate()}`
}

displayDate();


const buttonSign = document.querySelector(".fa-plus");

form.addEventListener("submit", function(e){
    e.preventDefault();
});

userInput.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        e.preventDefault();
        showTodos();
        showNumberItems();
    }
});

buttonSign.addEventListener("click",  showTodos)

function showTodos(){
    let InputValue = userInput.value;

    if(InputValue.trim() === ""){
        alert("You must enter a valid input.");
        return;
    }
    let data = {
        "id":Date.now(),
        "todo":InputValue,
        "completed":false
    }
   
    listTodo.push(data);
    localStorage.setItem("todos", JSON.stringify(listTodo))
    updateTodoList(listTodo);
    showNumberItems();
    form.reset();
}


function detect_check_items(){
    todoContainer.addEventListener("change", function(e){
        e.preventDefault()
        if(e.target.type === "checkbox"){
            const id = Number(e.target.dataset.id);
            const isChecked = e.target.checked;

            const label = document.querySelector(`label[for="${e.target.id}"]`);
            label.classList.toggle("strikethrough-text", isChecked);
            
            listTodo = listTodo.map(todo =>
                todo.id === id ? {...todo, completed: isChecked} : todo
            );

            localStorage.setItem("todos", JSON.stringify(listTodo));

        }else{
            const label = document.querySelector(`label[for="${e.target.id}"]`);
            label.classList.remove("strikethrough-text");
        }
    });
}

detect_check_items();

function completed_todos_function(){
    // let completed_elements = document.querySelector(".complete");
    // let completed_elements_container = document.querySelector(".complete_todo");
    let filter_todo_container = document.querySelector(".filter-todo");
    filter_todo_container.addEventListener("click", function(e){
        if(e.target.classList.contains("complete")){
            currentFilter = "completed";
        }else if(e.target.classList.contains("active")){
            currentFilter = "active";
        }else if(e.target.classList.contains("all")){
            currentFilter = "all";
        }
        updateTodoList();
        showNumberItems();
    })
    
}


completed_todos_function();

function updateTodoList(){
    todoContainer.innerHTML = "";
    
    
    let todosToRender = listTodo;

    if(currentFilter === "completed"){
        todosToRender = listTodo.filter(todo => todo.completed === true);
    }
    
    if(currentFilter === "active"){
        todosToRender = listTodo.filter(todo => todo.completed === false)
    }
    
    todosToRender.forEach(todo =>{
        const {todoItem, actionItem} = createListTodos(todo);
        todoContainer.appendChild(actionItem);
        todoContainer.appendChild(todoItem);
    });

    checkEmptyState(listTodo);
}

function checkEmptyState(todos){
    if(todos.length === 0){
        document.querySelector(".complete-todo").style.display = "block";
    }else{
        document.querySelector(".complete-todo").style.display = "none";
    }
}



function createListTodos(todoElement){
    let checkbox = document.createElement("input");
    let label = document.createElement("label");
    const item = document.createElement("div");
    const item1 = document.createElement("div");
    
    item1.innerHTML = `
    <a class="update" onclick=update_item(${todoElement.id})>Update</a>
    /<a class="delete" onclick=delete_item(${todoElement.id})>Delete</a>`;

    item.classList.add("todo");
    checkbox.type = "checkbox";
    checkbox.name = todoElement.todo;
    checkbox.value = todoElement.todo;
    checkbox.id = `todo-${todoElement.id}`;
    checkbox.dataset.id = todoElement.id
    label.htmlFor = checkbox.id;
    label.innerHTML = todoElement.todo;
    
    item.appendChild(checkbox);
    item.appendChild(label);
    item.classList.add("animated-todo");  
    item1.classList.add("animated-todo");
    
    return {
        todoItem: item1, 
        actionItem: item
    };
}

function delete_item(id){
    todoContainer.addEventListener("click", function(e){
        if(e.target.classList.contains("delete")){
            listTodo = listTodo.filter((todo => todo.id != id));
            localStorage.setItem("todos", JSON.stringify(listTodo));
            updateTodoList();
            showNumberItems();
        }
    })
}

function showNumberItems(){
    let itemsLeft = listTodo.filter(todo => todo.completed === false)
    let contentMessage = itemsLeft.length <= 1 ? " active Item left": "active Items left";
    numberTodos.textContent = `${itemsLeft.length} ${contentMessage}`;
}


function update_item(id){
    todoContainer.addEventListener("click", function(e){
        if(e.target.classList.contains("update")){
            const todos = JSON.parse(localStorage.getItem("todos"));
            listTodo = listTodo.filter((todo => todo.id != id))
            const ContentTodo = todos.find(todo => todo.id === id)["todo"];
            userInput.value = ContentTodo;
            let valInput = userInput.value
            data ={
                "id": Date.now(),
                "todo": valInput
            } 
            listTodo.push(data);
            localStorage.setItem("todos", JSON.stringify(listTodo));
            updateTodoList();
            showNumberItems();
        }
    })
}

const clearCompleted = document.querySelector(".clear");

clearCompleted.addEventListener("click", function(e){
    listTodo = listTodo.filter(todo => todo.completed === false);
    localStorage.setItem("todos", JSON.stringify(listTodo));
    let div = document.createElement("div");
    div.classList.add("complete-todo");

    listTodo.forEach(todo =>{
        const {todoItem, actionItem} = createListTodos(todo);
        todoContainer.appendChild(actionItem);
        todoContainer.appendChild(todoItem);
    });

    updateTodoList();
    showNumberItems();
    todoContainer.appendChild(div);
})

updateTodoList();
showNumberItems();
displayDate();


