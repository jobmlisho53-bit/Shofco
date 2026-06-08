const ADMIN_PASSWORD =
"Joseph&&@#";

const loginCard =
document.getElementById("loginCard");

const dashboard =
document.getElementById("dashboard");

function checkAuth(){

if(
localStorage.getItem("adminAuth")
=== "true"
){

loginCard.style.display =
"none";

dashboard.style.display =
"block";

loadApplicants();

}

}

document
.getElementById("loginBtn")
?.addEventListener(
"click",
()=>{

const password =
document
.getElementById("password")
.value;

if(password === ADMIN_PASSWORD){

localStorage.setItem(
"adminAuth",
"true"
);

location.reload();

}else{

document
.getElementById("loginMessage")
.innerText =
"Wrong password";

}

});

document
.getElementById("logoutBtn")
?.addEventListener(
"click",
()=>{

localStorage.removeItem(
"adminAuth"
);

location.reload();

});

checkAuth();
