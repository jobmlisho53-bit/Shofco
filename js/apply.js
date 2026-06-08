const form =
document.getElementById("applicationForm");

const message =
document.getElementById("message");

function calculateScore(
    ram,
    termux,
    internet,
    hours
){

    let score = 0;

    if(ram === "4GB") score += 20;
    if(ram === "6GB") score += 30;
    if(ram === "8GB+") score += 40;

    if(termux === true)
        score += 20;

    if(internet === "Daily")
        score += 20;

    if(internet === "Weekly")
        score += 10;

    if(hours === "20+")
        score += 30;

    if(hours === "10-20")
        score += 20;

    if(hours === "5-10")
        score += 10;

    return score;
}

function getCategory(score){

    if(score >= 80)
        return "Easy To Train";

    if(score >= 60)
        return "Trainable";

    if(score >= 40)
        return "Needs Support";

    return "Not Suitable Yet";
}

form.addEventListener(
"submit",
async (e)=>{

e.preventDefault();

message.innerText =
"Submitting...";

const full_name =
document.getElementById("full_name").value;

const phone =
document.getElementById("phone").value;

const age =
Number(
document.getElementById("age").value
);

const ram =
document.getElementById("ram").value;

const termux =
document.getElementById("termux").value
=== "true";

const internet =
document.getElementById("internet").value;

const hours =
document.getElementById("hours").value;

const motivation =
document.getElementById("motivation").value;

const future_goal =
document.getElementById("future_goal").value;

try{

const { data: existing } =
await supabaseClient
.from("applications")
.select("phone")
.eq("phone", phone)
.maybeSingle();

if(existing){

message.innerText =
"Application already submitted with this phone number.";

return;
}

const score =
calculateScore(
ram,
termux,
internet,
hours
);

const category =
getCategory(score);

const { error } =
await supabaseClient
.from("applications")
.insert([{

full_name,
phone,
age,

ram,

termux,

internet_access:
internet,

hours_per_week:
hours,

motivation,

future_goal,

score,

category

}]);

if(error)
throw error;

message.innerText =
"Application submitted successfully.";

form.reset();

}
catch(err){

console.error(err);

message.innerText =
"Error submitting application.";

}

});
