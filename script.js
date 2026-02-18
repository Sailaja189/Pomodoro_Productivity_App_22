let t=1500,mode="work",run=0,int;
let s=+localStorage.s||0,f=+localStorage.f||0;
let tasks=JSON.parse(localStorage.tasks||"[]");
const $=id=>document.getElementById(id);
$("sessions").textContent=s;
$("focus").textContent=f;
function update(){
  let m=Math.floor(t/60),sec=t%60;
  $("time").textContent=
  `${m.toString().padStart(2,"0")}:${sec.toString().padStart(2,"0")}`;
  $("mode").textContent=mode=="work"?"Work Time":"Break Time";
}
function start(){
  if(run) return;
  run=1;
  int=setInterval(()=>{
    if(t--<=0){
      clearInterval(int); run=0;
      if(mode=="work"){
        s++; f+=25;
        localStorage.s=s; localStorage.f=f;
        $("sessions").textContent=s;
        $("focus").textContent=f;
        mode="break"; t=300;
      }else{ mode="work"; t=1500; }
    }
    update();
  },1000);
}
function pause(){ clearInterval(int); run=0; }
function reset(){ clearInterval(int); run=0; mode="work"; t=1500; update(); }
function addTask(){
  let v=$("taskInput").value.trim();
  if(!v) return;
  tasks.push({t:v,d:0});
  localStorage.tasks=JSON.stringify(tasks);
  render(); $("taskInput").value="";
}
function render(){
  $("taskList").innerHTML="";
  tasks.forEach((o,i)=>{
    $("taskList").innerHTML+=
    `<li class="${o.d?'done':''}">
      <span onclick="toggle(${i})">${o.t}</span>
      <button onclick="del(${i})">X</button>
    </li>`;
  });
  $("doneCount").textContent=tasks.filter(x=>x.d).length;
}
function toggle(i){
  tasks[i].d=!tasks[i].d;
  localStorage.tasks=JSON.stringify(tasks);
  render();
}
function del(i){
  tasks.splice(i,1);
  localStorage.tasks=JSON.stringify(tasks);
  render();
}
render();
update();