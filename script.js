let consultations =
JSON.parse(localStorage.getItem("consultations")) || [];

function saveData(){
localStorage.setItem(
"consultations",
JSON.stringify(consultations)
);
}

function addConsultation(){

let client =
document.getElementById("clientName").value;

let astrologer =
document.getElementById("astrologerName").value;

let date =
document.getElementById("date").value;

let link =
document.getElementById("recordingLink").value;

if(client===""){
alert("Client Name Required");
return;
}

consultations.push({
client,
astrologer,
date,
link
});

saveData();
displayConsultations();

document.getElementById("clientName").value="";
document.getElementById("astrologerName").value="";
document.getElementById("date").value="";
document.getElementById("recordingLink").value="";
}

function deleteConsultation(index){

consultations.splice(index,1);

saveData();

displayConsultations();
}

function displayConsultations(){

let search =
document.getElementById("search")
.value
.toLowerCase();

let output="";

consultations.forEach((c,index)=>{

if(c.client.toLowerCase().includes(search)){

output+=`
<div class="card">
<h3>👤 ${c.client}</h3>

<p>🔮 <b>Astrologer:</b> ${c.astrologer}</p>

<p>📅 <b>Date:</b> ${c.date}</p>

<p>
🎥
<a href="${c.link}" target="_blank">
Open Recording
</a>
</p>

<p>
<a href="${c.link}" target="_blank">
Open Recording
</a>
</p>
<button onclick="editConsultation(${index})">
Edit
</button>

<button onclick="deleteConsultation(${index})">
Delete
</button>

</div>
`;
}

});

document.getElementById("consultationList")
.innerHTML=output;

document.getElementById("totalRecords").innerText =
consultations.length;

displayConsultations();
function editConsultation(index){

let newName = prompt(
"Enter New Client Name",
consultations[index].client
);

if(newName){

consultations[index].client = newName;

saveData();

displayConsultations();

}

}