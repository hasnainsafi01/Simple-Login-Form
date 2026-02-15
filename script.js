let emailinput = document.getElementById("emailinput");
let passwordinput = document.getElementById("passwordinput");
let emailerror = document.getElementById("emailerror");
let passworderror = document.getElementById("passworderror");
let btn = document.getElementById("btn");
let screen = document.getElementById("screen");
let cemail = "hasnainsafi01@gmail.com";
let cpassword = "hasnainsafi111";

btn.addEventListener("click", () => {
  let email = emailinput.value;
  let password = passwordinput.value;

  if (email === "") {
    emailerror.innerHTML = "Pelase Enter Your Email";

    return;
   
  }
  if (password === "") {
    passworderror.innerHTML = "Pelase Enter Your Password";

    return;
  
  }
  if (email === cemail && password === cpassword) {
    //  emailerror.innerHTML='Locking Good'
    //     passworderror.innerHTML='Locking Good'

    screen.innerHTML = "Login Successful";
  } else {
    screen.innerHTML = "Worng Password or Email";
  }
   emailerror.innerHTML = "";
     passworderror.innerHTML = "";
  emailinput.value = "";
//   screen.innerHTML='';
  passwordinput.value = "";
});
