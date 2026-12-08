
const addtask = document.getElementById("addtask");
const container = document.getElementById("container");
const clearall = document.getElementById("clearall");

let newX = 0, newY = 0, startX = 0, startY = 0;
let currentcard = null;

 
///

addtask.addEventListener("click", function() {

    const box = document.createElement('div');
    box.classList.add('taskcard');
    box.style.left = '50px';
    box.style.top = '50px';
    container.append(box);
    
    box.addEventListener('mousedown', mouseDown);

    const textarea = document.createElement("textarea");
    textarea.classList.add('tasktext');
    textarea.placeholder = "what to do...";
    textarea.name = "note";
    box.appendChild(textarea);

    textarea.addEventListener("input", saveTasks);
    saveTasks();

    const deletebutton = document.createElement("button");
    deletebutton.classList.add('deletetask');
    deletebutton.textContent = '-';
    box.append(deletebutton);

    deletebutton.addEventListener("click", function(e) {
        box.remove();
        saveTasks();
    });
});

function saveTasks() {
    const tasks = document.querySelectorAll('.taskcard');
    let savedTasks = [];
    tasks.forEach(card => {
        const textvalue = card.querySelector('.tasktext').value;
        const textareawh = card.querySelector('.tasktext');

        savedTasks.push({
            x: card.style.left,
            y: card.style.top,
            text: textvalue,
            width: textareawh.offsetWidth + 'px',
            height: textareawh.offsetHeight + 'px',
        });
    });
    localStorage.setItem("tasks", JSON.stringify(savedTasks));
    
}


const savedTasks = JSON.parse(localStorage.getItem("tasks")) 

savedTasks.forEach(task => {

    const box = document.createElement('div');
    box.classList.add('taskcard');
    box.style.left = task.x;
    box.style.top = task.y;
    container.append(box);

    box.addEventListener('mousedown', mouseDown);


    const textarea = document.createElement("textarea");
    textarea.classList.add('tasktext');
    textarea.style.width = task.width ;
    textarea.style.height = task.height;

    textarea.placeholder = "what to do...";
    textarea.value = task.text;
    box.appendChild(textarea);

    const deletebutton = document.createElement("button");
    deletebutton.classList.add('deletetask');
    deletebutton.textContent = '-';
    box.append(deletebutton);
    
    deletebutton.addEventListener("click", function(e) {
        box.remove();
        saveTasks();
    });

    textarea.addEventListener("input", saveTasks);

});


function mouseDown(e) {

    currentcard = e.currentTarget;

    startX = e.clientX;
    startY = e.clientY;

    document.addEventListener('mousemove', mouseMove);
    document.addEventListener('mouseup', mouseUp);

}


function mouseMove(e) {
    if (!currentcard) return;
    newX = startX - e.clientX;
    newY = startY - e.clientY;
    startX = e.clientX;
    startY = e.clientY;
    currentcard.style.top = (currentcard.offsetTop - newY) + 'px';
    currentcard.style.left = (currentcard.offsetLeft - newX) + 'px';
    saveTasks();
}


function mouseUp(e) {
    document.removeEventListener('mousemove', mouseMove);
    currentcard = null;
    saveTasks();
}


clearall.addEventListener("click", function() {
    const tasks = document.querySelectorAll(".taskcard");
    tasks.forEach(card => {
        card.remove();
    });
    localStorage.removeItem("tasks");
});
