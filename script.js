const input=document.getElementById("taskInput"); 
const addBtn=document.getElementById("addBtn");
 const taskList=document.getElementById("taskList"); 
 let tasks=JSON.parse(localStorage.getItem("tasks")) || []; 
 function saveTasks(){ 
    localStorage.setItem("tasks",JSON.stringify(tasks)); 
} 
function renderTasks(){ 
    taskList.innerHTML=""; tasks.forEach((task,index)=>{ 
        const li=document.createElement("li"); li.innerHTML=` <span class="${task.completed?'completed':''}"> ${task.name} 
        </span> 
        <div class="actions"> 
        <button onclick="toggleTask(${index})">✔</button>
         <button onclick="editTask(${index})">✏</button> 
         <button onclick="deleteTask(${index})">❌</button> 
         </div> `; 
         taskList.appendChild(li); 
        }); saveTasks(); 
    } addBtn.addEventListener("click",()=>{ 
        if(input.value==="") return;
         tasks.push({ 
            name:input.value, 
            completed:false 
        }); 
         input.value=""; 
         renderTasks(); 
        });
        function deleteTask(index){ 
            tasks.splice(index,1); 
            renderTasks(); 
        } function editTask(index){ 
            let newTask=prompt("Edit Task",tasks[index].name); 
            if(newTask){
                 tasks[index].name=newTask; 
                 renderTasks(); } } 
                 function toggleTask(index){ 
                    tasks[index].completed=!tasks[index].completed; 
                    renderTasks(); 
                } renderTasks();
