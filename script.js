document.getElementById("formulario")
.addEventListener("submit", function(e){

e.preventDefault();

let nombre = document.getElementById("nombre").value;
let correo = document.getElementById("correo").value;
let telefono = document.getElementById("telefono").value;
let empresa = document.getElementById("empresa").value;
let mensaje = document.getElementById("mensaje").value;

let respuesta = document.getElementById("respuesta");

if(nombre==="" || correo==="" || telefono==="" ||
empresa==="" || mensaje===""){
    respuesta.innerHTML="⚠ Complete todos los campos";
    respuesta.style.color="#ff4d4d";
}else{
    respuesta.innerHTML="✅ Datos enviados correctamente";
    respuesta.style.color="#00ff88";
}
});