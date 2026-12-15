console.log("Javascript executado")

const usuarioid = sessionStorage.getItem("userId")
console.log(usuarioid)

if(!usuarioid){
    console.log("ID NÃO ENCONTRADO NO SESSION STORAGE");
}
else{
    

fetch(`http://localhost:1880/api/data/user/${usuarioid}`,{
 method: "GET"
}
   
)
.then(res => res.json())
.then(response =>
{
    if(response.sucess === true){
document.getElementById("name_in").value = response.name;
document.getElementById("pass_in").value = response.password;
    }
})

.catch(error => {
    console.log(error)
})
}

function editUser(event){
    console.log("BOTÃO ACIONOU A FUNÇÃO");
  editname = document.getElementById("name_in").value;
editpass = document.getElementById("pass_in").value;
  let usuarioid = sessionStorage.getItem("userId");

editData = {
    id: usuarioid,
    p_name_edit : editname,
    p_pass_edit: editpass
}
SaveEdit(editData)
}



function SaveEdit(editData) {
    fetch("http://localhost:1880/api/edit", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(editData)
    })
    .then(res => res.json())
    .then(response => {
        if (response.sucess === true) {
            alert("Sucess");
        } else {
            alert("Error");
        }
    })
    .catch(error => {
        console.error("Erro:", error);
    });
}

function deleteUser(event){
    console.log("BOTÃO ACIONOU A FUNÇÃO de del");
  delname = document.getElementById("name_in").value;
delpass = document.getElementById("pass_in").value;
  let usuarioid = sessionStorage.getItem("userId");

delData = {
    id: usuarioid,
    p_name_del : delname,
    p_pass_del: delpass
}
SaveDel(delData)
}

function SaveDel(delData){
    fetch("http://localhost:1880/api/delete",{
        method:"POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(delData)
    }
    ).then(res => res.json())
    .then(response => {
        if (response.sucess === true) {
            alert("Sucess in Deleting");
             setTimeout(() => {
        window.location.href = "homepage.html";
    }, 3000);
        } else {
            alert("Error in Deleting");
        }
    })
    .catch(error => {
        console.error("Erro:", error);

    })
}

//const btnOpen = document.getElementById("btn-open");
//const btnClose = document.getElementById("btn-close");
//const menu = document.getElementById("fundo");


//function openMenu(){
 //menu.classList.add("open");
//}
//function closeMenu(){
 // menu.classList.remove("open");
//}


//tnOpen .addEventListener("click",openMenu);
//btnClose .addEventListener("click",closeMenu); 

const btnOpen = document.getElementById("btn-open");
const btnClose = document.getElementById("btn-close");
const menu = document.getElementById("fundo");

btnOpen.addEventListener("click", () => {
  menu.classList.add("open");
});

btnClose.addEventListener("click", () => {
  menu.classList.remove("open");
});