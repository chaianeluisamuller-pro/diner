




function signup(event){
    event.preventDefault();
      console.log("A função signup foi executada!");
    const input_name = document.getElementById('name');
    const input_password = document.getElementById('password');

    let name = input_name.value;
    let password = input_password.value;

    const data = {
        p_name : name,
        p_password : password
    }

    
saveSign(data);
}

function saveSign(data){
    fetch(`http://localhost:1880/api/signup`,{
        method: "POST",
        body: JSON.stringify(data)
    }).then(res => res.json())
    .then(data =>{
        alert("Sucess!")
         sessionStorage.setItem("login_name", data.p_name);
    sessionStorage.setItem("login_pass", data.p_password);

        console.log(data);
    }).catch(error =>{
        alert("Error!")
        console.error("Error when signing up:",error)
    })

    
}

window.onload = function() {

    const savedName = sessionStorage.getItem("login_name");
    const savedPass = sessionStorage.getItem("login_pass");

    document.getElementById("login_name").value = savedName || "";
    document.getElementById("log_pass").value = savedPass || "";}



function login(event){
    event.preventDefault();
    console.log("A função login foi executada!");
    const log_name = document.getElementById('login_name');
    const log_pass = document.getElementById('log_pass');

    let login_name = log_name.value;
    let login_pass = log_pass.value;

    const datalog ={
        p_namelog : login_name,
        P_passlog : login_pass
    }
checklogin(datalog);
}

function checklogin(datalog){
fetch(`http://localhost:1880/api/login`,{
    method: "POST",
    body: JSON.stringify(datalog)

}).then(res => res.json())
.then(datalogin =>{
    if(datalogin.sucess){
         alert("Login Sucess")
        setTimeout(() => {
        window.location.href = "homepage.html";
    }, 3000);
         console.log(datalogin)
    }
   else{
    alert("Usuário ou senha incorretos!");
   }
   
}).catch(error =>{
    console.error("Error when login in",error)
})
}