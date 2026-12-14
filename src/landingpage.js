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
