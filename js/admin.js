
let allApplicants = [];

async function loadApplicants(){

console.log("Loading applicants...");

const result =
await supabaseClient
.from("applications")
.select("*");

console.log(result);

if(result.error){

alert(
"ERROR: " +
result.error.message
);

console.error(result.error);

return;

}

allApplicants = result.data;

renderStats(result.data);

renderTable(result.data);

}

function renderStats(data){

document.getElementById(
"totalCount"
).innerText =
data.length;

}

function renderTable(data){

const tbody =
document.querySelector(
"#applicantsTable tbody"
);

tbody.innerHTML = "";

data.forEach(app=>{

tbody.innerHTML += `
<tr>

<td>${app.full_name}</td>

<td>${app.phone}</td>

<td>${app.ram}</td>

<td>${app.score}</td>

<td>${app.category}</td>

<td>

<button
onclick="viewApplicant(
'${app.id}'
)">
View
</button>

<button
onclick="deleteApplicant(
'${app.id}'
)">
Delete
</button>

</td>

</tr>
`;

});

}

function viewApplicant(id){

const app =
allApplicants.find(
a => a.id === id
);

if(!app) return;

alert(

`Name: ${app.full_name}

Phone: ${app.phone}

Age: ${app.age}

RAM: ${app.ram}

Score: ${app.score}

Category: ${app.category}

Motivation:
${app.motivation}

Future Goal:
${app.future_goal}`

);

}

async function deleteApplicant(id){

const confirmed =
confirm(
"Delete applicant?"
);

if(!confirmed)
return;

await supabaseClient
.from("applications")
.delete()
.eq("id", id);

loadApplicants();

}

document
.getElementById(
"searchInput"
)
.addEventListener(
"input",
filterApplicants
);

document
.getElementById(
"categoryFilter"
)
.addEventListener(
"change",
filterApplicants
);

function filterApplicants(){

const search =
document
.getElementById(
"searchInput"
)
.value
.toLowerCase();

const category =
document
.getElementById(
"categoryFilter"
)
.value;

const filtered =
allApplicants.filter(app=>{

const matchesSearch =
app.full_name
.toLowerCase()
.includes(search);

const matchesCategory =

category === ""

||

app.category ===
category;

return (
matchesSearch &&
matchesCategory
);

});

renderTable(filtered);

}

document
.getElementById(
"exportBtn"
)
.addEventListener(
"click",
()=>{

let csv =
"Name,Phone,RAM,Score,Category\n";

allApplicants.forEach(app=>{

csv +=
`${app.full_name},${app.phone},${app.ram},${app.score},${app.category}\n`;

});

const blob =
new Blob(
[csv],
{
type:"text/csv"
}
);

const url =
URL.createObjectURL(
blob
);

const link =
document.createElement(
"a"
);

link.href = url;

link.download =
"applicants.csv";

link.click();

});

loadApplicants();

