let userName = document.getElementById('userName') ;
let password = document.getElementById('password');
let signInButton = document.getElementById('signInButton');
let message = document.getElementById('message');

signInButton.addEventListener('click',(event)=>{
    event.preventDefault();
    if (userName.value === "" || password.value === "" ) {
        message.innerText = 'Please enter the Username and password';
    }
    else if (userName.value === "great" && password.value === "learning") {
        message.style.color = 'green';
        message.innerText = 'Username and Password is correct';
        location.replace('./html/index.html');
        console.log("login successfull");
    }
    else {
        message.style.color = 'red' ;
        message.innerText = 'Username or Password is incorrect. Please try again.';
    }
    userName.value = "";
    password.value = "";
});
function clearMessage () {
    message.innerText = "";
}
userName.addEventListener('keyup', clearMessage);
password.addEventListener('keyup', clearMessage);
