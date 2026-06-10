
function validaruso(usuario) {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    
     if (name === "Javier" && email === "javiermarroquin@gmail.com" && password === "123456") {
        alert("Usuario válido correctamente.");
        return true;

    } else if (name === "Maria" && email === "mariapaula@gmail.com" && password === "123") {
        alert("Usuario válido correctamente.");
        return true;
    
    } else if (name === "Daniela" && email === "danielasantizo@gmail.com" && password === "1245") {
        alert("Usuario válido correctamente.");
        return true;

    } else {
        alert("Por favor, complete todos los campos correctamente.");
        return false;
    }
}
