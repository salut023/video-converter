async function downloadVideo(){

const button =
document.querySelector("button");

button.innerText =
"Téléchargement en cours...";

const url =
document.getElementById("url").value;

const res = await fetch("/download", {

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({ url })

});

const data = await res.json();

if(data.success){

window.location = data.file;

button.innerText = "Télécharger";

}else{

button.innerText = "Erreur";

}

}