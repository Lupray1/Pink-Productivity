/* ==========================
   Pink Productivity
   Dashboard JavaScript
========================== */



// Get Elements

const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const addBtn = document.getElementById("addTask");

const taskList = document.getElementById("taskList");

const progress = document.getElementById("progress");
const progressText = document.getElementById("progressText");

const todayDate = document.getElementById("todayDate");




// ==========================
// Date
// ==========================


function showDate(){


    const date = new Date();


    const options = {

        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric"

    };


    todayDate.innerHTML =
    date.toLocaleDateString("en-US", options);


}


showDate();




// ==========================
// Tasks Storage
// ==========================


let tasks = JSON.parse(
    localStorage.getItem("tasks")
) || [];





// ==========================
// Display Tasks
// ==========================


function displayTasks(){


    taskList.innerHTML="";



    tasks.forEach((task,index)=>{



        const div = document.createElement("div");


        div.className =
        task.completed 
        ? "task completed"
        : "task";



        div.innerHTML = `


        <div class="task-info">


            <span class="task-title">
                ${task.title}
            </span>


            <span class="task-category">
                ${task.category}
            </span>


        </div>



        <div class="task-actions">


            <button 
            class="complete"
            onclick="completeTask(${index})">

            ✓

            </button>



            <button 
            class="edit"
            onclick="editTask(${index})">

            ✎

            </button>



            <button 
            class="delete"
            onclick="deleteTask(${index})">

            ×

            </button>



        </div>


        `;



        taskList.appendChild(div);



    });



    updateProgress();


}






// ==========================
// Add Task
// ==========================


addBtn.addEventListener(
"click",
()=>{


    const title =
    taskInput.value.trim();



    if(title===""){


        alert("Write a task first 🌸");

        return;


    }



    const newTask = {


        title:title,

        category:category.value,

        completed:false


    };



    tasks.push(newTask);



    saveTasks();



    displayTasks();



    taskInput.value="";



});








// ==========================
// Delete Task
// ==========================


function deleteTask(index){



    tasks.splice(index,1);



    saveTasks();



    displayTasks();


}







// ==========================
// Edit Task
// ==========================


function editTask(index){



    const newTitle =
    prompt(
        "Edit your task:",
        tasks[index].title
    );



    if(newTitle && newTitle.trim()!==""){



        tasks[index].title =
        newTitle;



        saveTasks();



        displayTasks();


    }


}








// ==========================
// Complete Task
// ==========================


function completeTask(index){



    tasks[index].completed =
    !tasks[index].completed;



    saveTasks();



    displayTasks();


}







// ==========================
// Progress
// ==========================


function updateProgress(){



    if(tasks.length===0){


        progress.style.width="0%";

        progressText.innerHTML="0%";


        return;


    }




    const completed =
    tasks.filter(
        task=>task.completed
    ).length;




    const percent =
    Math.round(
        (completed/tasks.length)*100
    );



    progress.style.width =
    percent+"%";



    progressText.innerHTML =
    percent+"%";



}








// ==========================
// Local Storage
// ==========================


function saveTasks(){


    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );


}







// ==========================
// Back Button
// ==========================


function goBack(){


    window.location.href="index.html";


}







// Start

displayTasks();