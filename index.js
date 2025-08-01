
// Productivity Dashboard Code
function openFeatures(){
     let allElems =document.querySelectorAll(".elem");
 let fullElemPage = document.querySelectorAll(".fullElem");
 let fullElemPagebackBtns = document.querySelectorAll(".fullElem .back")
 
  allElems.forEach(function(elem){
   elem.addEventListener("click", function(){
    fullElemPage[elem.id].style.display = "block"
   })
 })

 fullElemPagebackBtns.forEach(function(back){
  back.addEventListener("click", function(){
   fullElemPage[back.id].style.display = "none"
 })
 })
}
openFeatures()

function todoList(){
  
let CurrentTask = []

if(localStorage.getItem("currentTask")){
  CurrentTask = JSON.parse(localStorage.getItem('currentTask'))
}else{
  console.log('task list is empty');
  
}

 function renderTask(){
  
  let allTask = document.querySelector(".allTask")

 let sum = ''
 CurrentTask.forEach(function(elem){
     sum = sum + `
       <div class="task">
       <h5>${elem.task}<span class=${elem.imp}>imp</span></h5>
       <button id=${IDBIndex}>Mark as Completed</button>        
      </div>`
 })
 allTask.innerHTML = sum

  localStorage.setItem("currentTask", JSON.stringify(CurrentTask))
    
  document.querySelectorAll('.task button').forEach(function(btn){
   btn.addEventListener("click", function(){
   CurrentTask.splice(btn.id, 1)
   renderTask()
   })
})
 }
renderTask()



let form = document.querySelector(".addTask form");
let taskInpput = document.querySelector(".addTask  form input");
let taskDetailsInput = document.querySelector(".addTask form textarea")
let taskCheckbox = document.querySelector('.addTask form  #check')

form.addEventListener("submit", (e)=>{
    e.preventDefault()
  
    // console.log(taskInpput.value , taskDetailsInput.value);
    // console.log(taskCheckbox.value);
    CurrentTask.push({
      task: taskInpput.value,
      details: taskDetailsInput.value,
      imp: taskCheckbox.checked
     }
    )
     renderTask()
    
   
    
})

}
todoList()



// Daily Planner Code
function dailyPlanner(){
  
 var dayPlanner = document.querySelector(".day-planeer");

var dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {};
 

 var hours = Array.from({length:18}, (elem,idx)=>`${6+idx}:00 - ${7+idx}:00`);


 var  wholeDaySum = ''
 hours.forEach(function(elem,idx){
  
  var saveData = dayPlanData[idx] || '';
  
     wholeDaySum = wholeDaySum + `<div class="day-planner-time">
                <p>${elem}</p>
                <input id="${idx}"} type="text" placeholder="..." value='${saveData}'>
            </div>`
 })
 

 dayPlanner.innerHTML = wholeDaySum

 var dayPlannerInput = document.querySelectorAll(".day-planeer input");

 dayPlannerInput.forEach(function(elem){
  elem.addEventListener('input', function(){
    dayPlanData[elem.id] = elem.value


    localStorage.setItem('dayPlanData',JSON.stringify(dayPlanData))
    
    
  })
 })


}
dailyPlanner()