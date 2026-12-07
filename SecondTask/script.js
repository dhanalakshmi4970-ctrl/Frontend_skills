function validateLogin(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username==="Dhanalakshmi" && password==="Dharshini@123"){
        document.getElementById("message").innerHTML=
        "Login Successfull.";
        document.getElementById("message").style.color="green";
    }
    else{
        document.getElementById("message").innerHTML=
        "Invalid Password or Email.";
        document.getElementById("message").style.color="red"
    }
    return false;
}