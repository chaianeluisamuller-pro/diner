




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
console.log(data)
}

function saveSign(data){
    fetch(`http://localhost:1880/api/signup`,{
        method: "POST",  
        
        body: JSON.stringify(data)
    }).then(res => res.json())
    .then(response =>{
        alert("Sucess!")
       

      const log_name = document.getElementById('login_name');
    const log_pass = document.getElementById('login_password');

    console.log("Dados do cadastro:", data);
    console.log("Nome:", data.p_name);
    console.log("Senha:", data.p_password);

    log_name.value = data.p_name;
    log_pass.value = data.p_password;
       

        console.log(data);
    }).catch(error =>{
        alert("Error!")
        console.error("Error when signing up:",error)
    })

    
}





function login(event){
    event.preventDefault();
    console.log("A função login foi executada!");
    const log_name = document.getElementById('login_name');
    const log_pass = document.getElementById('login_password');

    let login_name = log_name.value;
    let login_pass = log_pass.value;

    const datalog ={
        p_namelog : login_name,
        p_passlog : login_pass
    }
checklogin(datalog);
}

function checklogin(datalog){
fetch(`http://localhost:1880/api/login`,{
    method: "POST",
    body: JSON.stringify(datalog)

}).then(res => res.json())
.then(response =>{
    if(response.sucess === true){
         alert("Login Sucess")

          sessionStorage.setItem("userId", response.user.id);
        setTimeout(() => {
        window.location.href = "landingpage.html";
    }, 3000);
         console.log(response)
    }
   else{
    alert("Usuário ou senha incorretos!");
   }
   
}).catch(error =>{
    console.error("Error when login in",error)
})
}