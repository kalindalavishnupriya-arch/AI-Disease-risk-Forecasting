let patients=JSON.parse(localStorage.getItem("patients"))||[];

function save(){
localStorage.setItem("patients",JSON.stringify(patients));
}

function predict(){
const n=document.getElementById('name').value.trim();
const gender=document.getElementById('gender').value;
const age=+document.getElementById('age').value;
const w=+document.getElementById('weight').value;
const h=+document.getElementById('height').value;
const g=+document.getElementById('glucose').value;
const bp=+document.getElementById('bp').value;
const bloodGroup=document.getElementById('bloodGroup').value;
const smoking=document.getElementById('smoking').value;
const drinking=document.getElementById('drinking').value;

if(!n || !age || !w || !h || !g || !bp || !bloodGroup){
alert("Please fill all fields");
return;
}

if(patients.some(p=>p.name.toLowerCase()===n.toLowerCase())){
alert("Patient already exists.");
return;
}

if(age<1 || age>120){
alert("Enter valid age 1-120");
return;
}

if(w<10 || w>250){
alert("Enter valid weight 10-250 kg");
return;
}

if(h<2 || h>8){
alert("Enter valid height in feet (2.0 - 8.0)");
return;
}

let heightCm = h * 30.48;
let bmi=(w/((heightCm/100)*(heightCm/100))).toFixed(1);
let score=0,reasons=[];

if(age>45){score+=10;reasons.push("Age above 45");}
if(g>200){score+=30;reasons.push("Glucose above 200");}
if(bp>120){score+=20;reasons.push("Blood pressure above 120");}
if(bmi>30){score+=15;reasons.push("BMI above 30");}
if(smoking==="Yes"){score+=15;reasons.push("Smoking habit");}
if(drinking==="Yes"){score+=10;reasons.push("Alcohol drinking habit");}

let risk=score>=70?"HIGH RISK":score>=40?"MODERATE RISK":"LOW RISK";
let confidence=Math.min(95,60+Math.floor(score/2));
let diabetes=Math.min(95,40+score);
let heart=Math.min(92,35+score);
let stroke=Math.min(85,20+score);

let createdOn=new Date().toLocaleString('en-IN',{
day:'2-digit',
month:'2-digit',
year:'numeric',
hour:'2-digit',
minute:'2-digit',
hour12:true
});

let patient={
name:n,gender,age,weight:w,height:h,heightCm,bloodGroup,glucose:g,bp,
smoking,drinking,createdOn,bmi,score,risk,confidence,diabetes,heart,stroke,reasons
};

patients.push(patient);
save();
showReport(patient,"✅ AI report generated successfully");
render();

document.getElementById("report").scrollIntoView({
behavior:"smooth",
block:"start"
});
}

function showReport(p,message=""){
let color=p.risk==="HIGH RISK"?"#ef4444":p.risk==="MODERATE RISK"?"#f59e0b":"#22c55e";
let dietPlan="";
let exercisePlan="";

if(p.risk==="LOW RISK"){
dietPlan=`
<li>Maintain a balanced diet.</li>
<li>Eat fruits and green vegetables.</li>
<li>Drink enough water daily.</li>`;
exercisePlan=`
<li>Walk for 20-30 minutes daily.</li>
<li>Do stretching exercises.</li>
<li>Maintain regular physical activity.</li>`;
}
else if(p.risk==="MODERATE RISK"){
dietPlan=`
<li>Reduce sugar and salt intake.</li>
<li>Avoid junk and fried foods.</li>
<li>Increase fiber-rich foods.</li>`;
exercisePlan=`
<li>Walk for 30-40 minutes daily.</li>
<li>Do light cardio exercises.</li>
<li>Practice yoga for 15 minutes.</li>`;
}
else{
dietPlan=`
<li>Avoid sugar, oily foods, and soft drinks.</li>
<li>Eat low-fat and high-fiber foods.</li>
<li>Consult a doctor for a personalized diet.</li>`;
exercisePlan=`
<li>Do light walking for 20 minutes.</li>
<li>Practice breathing exercises.</li>
<li>Avoid heavy workouts without medical advice.</li>`;
}

const report=document.getElementById('report');
report.className="card";
report.innerHTML=`
<h2>📋 AI Risk Assessment Report</h2>
<p><b>📅 Registered On:</b> ${p.createdOn}</p>
${message?`<p style="color:#22c55e;"><b>${message}</b></p>`:""}

<h2 style="color:${color};">${p.risk}</h2>

<p><b>Name:</b> ${p.name}</p>
<p><b>Gender:</b> ${p.gender}</p>
<p><b>Age:</b> ${p.age}</p>
<p><b>Weight:</b> ${p.weight} kg</p>
<p><b>Height:</b> ${p.height} ft (${p.heightCm.toFixed(1)} cm)</p>
<p><b>Blood Group:</b> ${p.bloodGroup}</p>
<p><b>Glucose:</b> ${p.glucose}</p>
<p><b>Blood Pressure:</b> ${p.bp}</p>
<p><b>Smoking:</b> ${p.smoking}</p>
<p><b>Drinking:</b> ${p.drinking}</p>
<p><b>BMI:</b> ${p.bmi}</p>

<h3>Risk Score: ${p.score}/100</h3>
<div class="progress">
<div class="bar" style="width:${p.score}%;background:${color};">${p.score}%</div>
</div>

<h3>Confidence: ${p.confidence}%</h3>

<h3>Explainable AI / Key Risk Factors</h3>
<ul>
${p.reasons.map(x=>'<li>'+x+'</li>').join('') || '<li>No major risk factors</li>'}
</ul>

<h3>Disease Forecast</h3>
Diabetes
<div class="progress"><div class="bar" style="width:${p.diabetes}%">${p.diabetes}%</div></div>
Heart Disease
<div class="progress"><div class="bar" style="width:${p.heart}%">${p.heart}%</div></div>
Stroke
<div class="progress"><div class="bar" style="width:${p.stroke}%">${p.stroke}%</div></div>

<h3>Recommended Tests</h3>

<div>
<b>HbA1c Test</b>
<span class="arrow" onclick="toggleTest('test1')">▶</span>
<div id="test1" class="test-details">
Checks average blood sugar level over the last 2-3 months.
</div>
</div>

<div>
<b>Lipid Profile</b>
<span class="arrow" onclick="toggleTest('test2')">▶</span>
<div id="test2" class="test-details">
Measures cholesterol and fat levels in blood.
</div>
</div>

<div>
<b>ECG</b>
<span class="arrow" onclick="toggleTest('test3')">▶</span>
<div id="test3" class="test-details">
Records electrical activity of the heart.
</div>
</div>

<div>
<b>Blood Pressure Monitoring</b>
<span class="arrow" onclick="toggleTest('test4')">▶</span>
<div id="test4" class="test-details">
Helps monitor hypertension and heart-related risks.
</div>
</div>

<h3>Diet Plan</h3>
<ul>${dietPlan}</ul>

<h3>Exercise Plan</h3>
<ul>${exercisePlan}</ul>

<h3>Follow-up Schedule</h3>
<table>
<tr><th>Checkup</th><th>Frequency</th></tr>
<tr><td>Blood Sugar</td><td>Monthly</td></tr>
<tr><td>Blood Pressure</td><td>Weekly</td></tr>
<tr><td>Cholesterol</td><td>Every 3 Months</td></tr>
</table>
`;
}

function viewPatient(index){
let p=patients[index];
if(!p) return;

document.getElementById('name').value=p.name;
document.getElementById('gender').value=p.gender;
document.getElementById('age').value=p.age;
document.getElementById('weight').value=p.weight;
document.getElementById('height').value=p.height;
document.getElementById('glucose').value=p.glucose;
document.getElementById('bp').value=p.bp;
document.getElementById('bloodGroup').value=p.bloodGroup;
document.getElementById('smoking').value=p.smoking;
document.getElementById('drinking').value=p.drinking;

showReport(p,"✅ Previous saved patient report loaded successfully");

window.scrollTo({
top:0,
behavior:"smooth"
});

setTimeout(()=>{
document.getElementById("report").scrollIntoView({
behavior:"smooth",
block:"start"
});
},200);
}

function render(){
document.getElementById("history").innerHTML=
patients.map((p,i)=>`
<tr>
<td><span class="name-link" onclick="viewPatient(${i})">${p.name}</span></td>
<td>${p.risk}</td>
<td>${p.score}</td>
<td><button onclick="deletePatient(${i})">🗑 Delete</button></td>
</tr>
`).join("");

document.getElementById("total").innerText=patients.length;
document.getElementById("high").innerText=patients.filter(x=>x.risk==="HIGH RISK").length;
document.getElementById("moderate").innerText=patients.filter(x=>x.risk==="MODERATE RISK").length;
document.getElementById("low").innerText=patients.filter(x=>x.risk==="LOW RISK").length;
}

function searchPatient(){
let f=document.getElementById('search').value.toUpperCase();
document.querySelectorAll('#history tr').forEach(r=>{
r.style.display=r.innerText.toUpperCase().includes(f)?'':'none';
});
}

function toggleDark(){
document.body.classList.toggle('dark');
}

function toggleTest(id){
let box=document.getElementById(id);
if(box.classList.contains("show")){
    box.classList.remove("show");
} else {
    box.classList.add("show");

}
}


function deletePatient(index){
if(confirm("Delete this patient record?")){
patients.splice(index,1);
save();
render();
document.getElementById("report").innerHTML="<h2>📋 AI Risk Assessment Report</h2><p>Patient deleted.</p>";
}
}

function clearAllPatients(){
if(confirm("Are you sure you want to delete all patient records?")){
patients=[];
save();
render();
document.getElementById("report").innerHTML="<h2>📋 AI Risk Assessment Report</h2><p>No patient data available.</p>";
}
}

render();
