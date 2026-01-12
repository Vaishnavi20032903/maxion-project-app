let currentExtendIndex = -1;
// Ask permission for notifications
if (Notification.permission !== "granted") {
  Notification.requestPermission();
}

function saveProject(){
  let company = document.getElementById("company").value;
  let project = document.getElementById("project").value;
  let start = document.getElementById("start").value;
  let end = document.getElementById("end").value;

  if(company=="" || project=="" || start=="" || end==""){
    alert("Please fill all fields");
    return;
  }

  let projectData = {
    company,
    project,
    start,
    end,
    completed:false
  };

  let projects = JSON.parse(localStorage.getItem("projects")) || [];
  projects.push(projectData);
  localStorage.setItem("projects", JSON.stringify(projects));

  alert("Project Saved Successfully!");
  displayProjects();
}

function daysRemaining(endDate){
  let today = new Date();
  let end = new Date(endDate);
  let diff = end - today;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function sendNotification(title, msg){
  if(Notification.permission === "granted"){
    new Notification(title,{
      body: msg,
      icon: "logo.png"
    });
  }
}

function extendDate(index){
  currentExtendIndex = index;
  document.getElementById("extendPopup").style.display = "flex";
}
function saveExtendedDate(){
  let newDate = document.getElementById("extendDateInput").value;

  if(newDate === ""){
    alert("Please select a date");
    return;
  }

  let projects = JSON.parse(localStorage.getItem("projects"));
  projects[currentExtendIndex].end = newDate;
  localStorage.setItem("projects", JSON.stringify(projects));

  closeExtendPopup();
  displayProjects();
}

function closeExtendPopup(){
  document.getElementById("extendPopup").style.display = "none";
  document.getElementById("extendDateInput").value = "";
}


function displayProjects(){
    

  let projects = JSON.parse(localStorage.getItem("projects")) || [];
  updateDashboard(projects);

  let projectList = document.getElementById("projectList");
  projectList.innerHTML = "<h2>Project List</h2>";

  projects.forEach((p, index)=>{
    let days = daysRemaining(p.end);
    let status = "";
    let color = "";

    if(days > 3){
      status = "🟢 On Track";
      color = "green";
    }
    else if(days <= 3 && days > 0){
      status = "🟠 Near Deadline (" + days + " days left)";
      color = "orange";
      sendNotification("⏰ Deadline Near",
        `${p.company} - ${p.project} ends in ${days} days`);
    }
    else{
      status = "🔴 Deadline Passed";
      color = "red";
      sendNotification("🚨 Deadline Expired",
        `${p.company} - ${p.project} deadline is over!`);
    }

    projectList.innerHTML += `
      <div class="project-card" style="border-left:5px solid ${color}">
        <b>${p.company}</b><br>
        ${p.project}<br>
        ${p.start} → ${p.end}<br>
        <b>Status:</b> <span style="color:${color}">${status}</span><br><br>
        <button onclick="extendDate(${index})" style="background:gray">Extend Date</button>
      </div>
    `;
  });
}

displayProjects();

function updateDashboard(projects){
  let total = projects.length;
  let onTrack = 0;
  let near = 0;
  let expired = 0;

  projects.forEach(p=>{
    let days = daysRemaining(p.end);
    if(days > 3){
      onTrack++;
    } 
    else if(days <= 3 && days > 0){
      near++;
    } 
    else{
      expired++;
    }
  });

  document.getElementById("totalCount").innerText = total;
  document.getElementById("onTrackCount").innerText = onTrack;
  document.getElementById("nearCount").innerText = near;
  document.getElementById("expiredCount").innerText = expired;
}
