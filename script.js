let t=1500,timer,run=0,
s=localStorage.s||0,
f=localStorage.f||0,
tasks=JSON.parse(localStorage.tasks||"[]");

sessions.textContent=s;
focus.textContent=f;

function start(){
  if(run)return; run=1;
  timer=setInterval(()=>{
    if(--t<=0){
      clearInterval(timer); run=0;
      localStorage.s=++s;
      localStorage.f=f=+f+25;
      sessions.textContent=s;
      focus.textContent=f;
      t=1500;
    }
    time.textContent=("0"+Math.floor(t/60)).slice(-2)+":"+
                     ("0"+t%60).slice(-2);
  },1000);
}

pause=()=>{clearInterval(timer);run=0;}
reset=()=>{clearInterval(timer);run=0;t=1500;
  time.textContent="25:00";}

addTask=()=>{
  if(!taskInput.value)return;
  taskList.innerHTML+=
  `<li onclick="this.style.textDecoration='line-through';
  doneCount.textContent=taskList.querySelectorAll('li[style]').length">
  ${taskInput.value}</li>`;
  taskInput.value="";
}
