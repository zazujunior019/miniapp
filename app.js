const themeBtn = document.getElementById("themetoggle");
const counterDisplace = document.getElementById("counter");
const increment = document.getElementById("incrementbtn");
const decrement = document.getElementById("decrementbtn");
const addtask = document.getElementById("addtaskbtn");
const taskInput = document.getElementById("task-input");
const tasklist = document.getElementById("tasklist");
// const deletebtn = document.getElementById("deletebtn")

const body = document.body;
themeBtn.addEventListener("click", () => {
 document.body.classList.toggle("darkmode");
 if(document.body.classList.contains("darkmode")){
   themeBtn.textContent = "toggle light mode ☀️"
 } else {
  themeBtn.textContent = "toggle dark mode🌙"
 }
})
let currentCount = 0;
function updatecounterdisplay(){
 counterDisplace.textContent = currentCount;
  
}
increment.addEventListener("click", () => {
    currentCount ++;
    updatecounterdisplay(); 
    
  });
  decrement.addEventListener("click", () =>{
    
      if(currentCount > 0 ){
   
   currentCount --;
        
     }
      updatecounterdisplay(); 
  })
  addtask.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("please type something first");
        return;
    };
    
    // create the new element
    const newLi = document.createElement("li");
    const textSpan = document.createElement("span");
    const deletebtn = document.createElement("button");
    
    textSpan.textContent = taskText;
    deletebtn.textContent = "delete";
    deletebtn.classList.add("deletebtn");

    newLi.appendChild(textSpan);
    newLi.appendChild(deletebtn);

    tasklist.appendChild(newLi);

    taskInput.value = "";
  deletebtn.addEventListener("click", () => {
        newLi.remove();
    });

    taskInput.addEventListener("keypress", (event) => {
      if(event.key === "enter"){
        addtask.click();
      }
    })
   
  });
   
//  const li = document.getElementById("li");
//  const text_span = document.createElement("span");
//  const deletebtn = document.createElement("button");
//  text_span.textContent = taskInput; 
//  li.appendChild(text_span);
//  li.appendChild(deletebtn);
 
//  themeBtn.addEventListenera("click", () =>{
//     themeBtn.classList.add("darkmode")
// console.log(themeBtn.classList.add("darkmode"))
//     themeBtn.classList.toggle("darkmode")
//  })
 

// if(task === "" || task === "  "){
//     console.log
// }
// const task_text = taskInput.value();
// alert("that thing is wrong");
