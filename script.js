
const jobs = [
  {
    id:1,
    companyName:"Mobile First Corp",
    position:"Frontend Developer",
    location:"Dhaka",
    type:"Full Time",
    salary:"50,000 BDT",
    description:"Develop responsive web applications using modern JavaScript frameworks.",
    status:"all"
  },
  {
    id:2,
    companyName:"WebFlow Agency",
    position:"UI Designer",
    location:"Remote",
    type:"Contract",
    salary:"40,000 BDT",
    description:"Design clean and user friendly interfaces for web products.",
    status:"all"
  },
  {
    id:3,
    companyName:"DataWise Solutions",
    position:"Data Analyst",
    location:"Chittagong",
    type:"Full Time",
    salary:"60,000 BDT",
    description:"Analyze business data and create detailed reports.",
    status:"all"
  },
  {
    id:4,
    companyName:"CloudTech",
    position:"Backend Developer",
    location:"Dhaka",
    type:"Full Time",
    salary:"70,000 BDT",
    description:"Build secure APIs and scalable server systems.",
    status:"all"
  },
  {
    id:5,
    companyName:"Innovate Labs",
    position:"UX Researcher",
    location:"Sylhet",
    type:"Part Time",
    salary:"30,000 BDT",
    description:"Conduct user research and improve product experience.",
    status:"all"
  },
  {
    id:6,
    companyName:"MegaCom",
    position:"React Developer",
    location:"Remote",
    type:"Full Time",
    salary:"65,000 BDT",
    description:"Develop SPA using React and modern tools.",
    status:"all"
  },
  {
    id:7,
    companyName:"StartupX",
    position:"QA Engineer",
    location:"Dhaka",
    type:"Contract",
    salary:"35,000 BDT",
    description:"Test web applications and ensure product quality.",
    status:"all"
  },
  {
    id:8,
    companyName:"TechCore Industries",
    position:"Full Stack Developer",
    location:"Rajshahi",
    type:"Full Time",
    salary:"80,000 BDT",
    description:"Work on both frontend and backend development.",
    status:"all"
  }
];

let currentTab="all";

const container=document.getElementById("jobContainer");
const empty=document.getElementById("emptyState");
const tabs=document.querySelectorAll(".tab");

function renderJobs(){
  container.innerHTML="";
  const filtered=jobs.filter(job=>{
    if(currentTab==="all") return true;
    return job.status===currentTab;
  });

  document.getElementById("tabCount").innerText=`${filtered.length} jobs`;

  if(filtered.length===0){
    empty.classList.remove("hidden");
  }else{
    empty.classList.add("hidden");
  }

  filtered.forEach(job=>{
    const card=document.createElement("div");
    card.className="job-card";

    card.innerHTML=`
      <h3>${job.companyName}</h3>
      <div class="job-meta">${job.position} | ${job.location}</div>
      <div class="job-meta">${job.type} | ${job.salary}</div>
      <p>${job.description}</p>
      <div class="buttons">
        <button class="action interview-btn">Interview</button>
        <button class="action rejected-btn">Rejected</button>
      </div>
      <button class="delete-btn">Delete</button>
    `;

    card.querySelector(".interview-btn").onclick=()=>{
      job.status="interview";
      updateDashboard();
      renderJobs();
    };

    card.querySelector(".rejected-btn").onclick=()=>{
      job.status="rejected";
      updateDashboard();
      renderJobs();
    };

    card.querySelector(".delete-btn").onclick=()=>{
      const index=jobs.findIndex(j=>j.id===job.id);
      jobs.splice(index,1);
      updateDashboard();
      renderJobs();
    };

    container.appendChild(card);
  });

  updateDashboard();
}

function updateDashboard(){
  document.getElementById("totalCount").innerText=jobs.length;
  document.getElementById("interviewCount").innerText=
    jobs.filter(j=>j.status==="interview").length;
  document.getElementById("rejectedCount").innerText=
    jobs.filter(j=>j.status==="rejected").length;
}

tabs.forEach(tab=>{
  tab.onclick=()=>{
    tabs.forEach(t=>t.classList.remove("active"));
    tab.classList.add("active");
    currentTab=tab.dataset.tab;
    renderJobs();
  }
});

renderJobs();