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