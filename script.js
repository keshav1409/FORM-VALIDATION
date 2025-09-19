let validation=()=>{
    let borusername = document.getElementById("username")
    let boremail = document.getElementById("email")
    let borpassword = document.getElementById("password")
    let borconfirmPassword = document.getElementById("confirmPassword")
    let username = document.getElementById("username").value
    let email = document.getElementById("email").value
    let password = document.getElementById("password").value
    let confirmPassword = document.getElementById("confirmPassword").value
    let a=document.getElementById("err-user")
    let b=document.getElementById("err-email")
    let c=document.getElementById("err-pass")
    let d=document.getElementById("err-confirm")

    a.innerHTML=""
    b.innerHTML=""
    c.innerHTML=""
    d.innerHTML=""

    borconfirmPassword.style.border=""
    borpassword.style.border=""
    boremail.style.border=""
    borusername.style.border= ""

    const nameRegex = /^[a-zA-Z]{2,18}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z]+\.[a-zA-Z]{2,6}$/;
    const passRegex = /^[a-zA-Z0-9$]{8,15}$/;

    if(username===""){
        a.innerHTML="please enter your username!!!"
        borusername.style.border= "2px solid red"
        return false;
    }
    else if (!nameRegex.test(username)) {
         a.innerHTML = "Username must be more than 3 characters";
         boruser.style.border= "2px solid red"
        return false;
    }
   

    if (email==="") {
        b.innerHTML = "please enter your email id!!!";
        boremail.style.border="2px solid red"
        return false;
    }
    else if(!emailRegex.test(email)){
        b.innerHTML="invalid email format!!!"
        boremail.style.border="2px solid red"
        return false;
    }
   

   
    if (password==="") {
        c.innerHTML = "Please enter your password!!!";
        borpassword.style.border="2px solid red"
        return false;
    }
    else if(!passRegex.test(password)){
        c.innerHTML="Password should be 8-15 characters long and contain only letters/numbers"
        borpassword.style.border="2px solid red"
        return false;

    }
   

    if(confirmPassword===""){
        d.innerHTML="please confirm password!!!"
        borconfirmPassword.style.border="2px solid red"
        return false;
    }
    else if (confirmPassword !== password) {
        d.innerHTML= "Passwords do not match";
        borconfirmPassword.style.border="2px solid red"
        return false;
    }

   

    else{
        alert("form is submitted")
        return true
    }
    
}

