function validateform(){
    let valid = false;
    let ischeckbox = false;
    //clear error messages
    const errors = document.querySelectorAll(".error");
    errors.forEach((error)=> error.textContent ="");
    const inputs = document.querySelectorAll("input");
    inputs.forEach((input)=> input.classList.remove("invalid"));
 //firstname validation
 const firstname = document.querySelector("#firstname");
 const firstname_err = document.querySelector(".firstname-err");
//  alert(firstname.value);
if(firstname.value.trim() == ""){
    firstname_err.textContent = "This field is required";
    firstname.classList.add("invalid");
    valid = true;
}
 const lastname = document.querySelector("#lastname");
 const lastname_err = document.querySelector(".lastname-err");
//  alert(firstname.value);
if(lastname.value.trim() == ""){
    lastname_err.textContent = "This field is required";
    lastname.classList.add("invalid");
    valid = true;
}


//email validation
const email_regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const email = document.querySelector('#email');
const email_err = document.querySelector(".email-err");
if(email.value.trim() == ""){
    email_err.textContent = "This field is required";
    email.classList.add("invalid");
    valid = true;
} else if(!email_regex.test(email.value.trim())){
    email_err.textContent = "please enter a valid email address";
    email.classList.add("invalid");
    valid = true;
}
const phone = document.querySelector("#phone");
const phone_err = document.querySelector(".phone-err");
if(phone.value.trim() == ""){
    phone_err.textContent = "please enter your phone number";
    phone.classList.add("invalid");
    valid = true
}
const zip_code = document.querySelector("#zip");
if(zip_code.value.trim()== ""){
    zip_code.classList.add("invalid");
    valid = true;
}
const address = document.querySelector("#address");
if(address.value.trim()== ""){
    address.classList.add("invalid");
    valid = true;
}




const cost_1 = document.querySelector("#cost-1");
if(cost_1.value.trim() == ""){
    cost_1.classList.add("invalid");
    valid = true;
}else if(cost_1.value.trim() <= 0){
       cost_1.classList.add("invalid");
       valid = true;
};
const cost_2 = document.querySelector("#cost-2");
if(cost_2.value.trim() == ""){
    cost_2.classList.add("invalid");
    valid = true;
}else if(cost_2.value.trim() <= 0){
       cost_2.classList.add("invalid");
       valid = true;
};



if(!valid){
    firstname.value = "";
    lastname.value = "";
    email.value = "";
    phone.value = "";
    zip_code.value = "";
    address.value = "";
    cost_1.value = "";
     cost_2.value = "";
    const submitted = document.querySelector("#submitted");
     submitted.style.transform = 'translateY(0)';
    
    
}
 const checkbox_err = document.querySelector(".checkbox-err");
if(!ischeckbox){
    checkbox_err.textContent = "To submit this form ,you need to consent to being contacted";
    valid = true
}


}

    document.querySelector("#checkbox").addEventListener('click' ,()=>{
const checkbox = document.querySelector("#checkbox");
 ischeckbox = true;
})

document.querySelector("#form").addEventListener("submit", ()=>{
    event.preventDefault();
    validateform();
    
});