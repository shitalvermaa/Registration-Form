const form = document.getElementById("registrationForm");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const username = document.getElementById("username");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const dob = document.getElementById("dob");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const address = document.getElementById("address");
const city = document.getElementById("city");
const state = document.getElementById("state");
const country = document.getElementById("country");
const pincode = document.getElementById("pincode");

const profileImage = document.getElementById("profileImage");
const previewImage = document.getElementById("previewImage");

const addressCount = document.getElementById("addressCount");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const successModal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModal");

const loadingScreen = document.getElementById("loadingScreen");

const togglePassword = document.querySelectorAll(".togglePassword");

profileImage.addEventListener("change",function(){

    const file = this.files[0];

    if(!file) return;

    if(file.size > 2 * 1024 * 1024){
        alert("Image size should be less than 2 MB");
        this.value="";
        return;
    }

    const type = ["image/jpeg","image/jpg","image/png"];

    if(!type.includes(file.type)){
        alert("Only JPG JPEG PNG allowed");
        this.value="";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e){
        previewImage.src = e.target.result;
    }

    reader.readAsDataURL(file);

});

address.addEventListener("input",function(){

    addressCount.innerText = address.value.length;

});

togglePassword.forEach(function(icon){

    icon.addEventListener("click",function(){

        const target = document.getElementById(this.dataset.target);

        if(target.type==="password"){

            target.type="text";
            this.classList.remove("fa-eye");
            this.classList.add("fa-eye-slash");

        }else{

            target.type="password";
            this.classList.remove("fa-eye-slash");
            this.classList.add("fa-eye");

        }

    });

});

password.addEventListener("input",function(){

    let value=password.value;

    let strength=0;

    if(value.length>=8) strength++;

    if(/[A-Z]/.test(value)) strength++;

    if(/[a-z]/.test(value)) strength++;

    if(/[0-9]/.test(value)) strength++;

    if(/[!@#$%^&*(),.?":{}|<>]/.test(value)) strength++;

    if(strength<=2){

        strengthBar.style.width="30%";
        strengthBar.style.background="red";
        strengthText.innerText="Weak Password";

    }

    else if(strength==3 || strength==4){

        strengthBar.style.width="65%";
        strengthBar.style.background="orange";
        strengthText.innerText="Medium Password";

    }

    else{

        strengthBar.style.width="100%";
        strengthBar.style.background="green";
        strengthText.innerText="Strong Password";

    }

});

firstName.addEventListener("input", validateFirstName);
lastName.addEventListener("input", validateLastName);
username.addEventListener("input", validateUsername);
email.addEventListener("input", validateEmail);
phone.addEventListener("input", validatePhone);

function validateFirstName(){

    let value = firstName.value.trim();

    let regex = /^[A-Za-z]{3,25}$/;

    if(value===""){
        showError(firstName,"First name is required");
        return false;
    }

    if(!regex.test(value)){
        showError(firstName,"Only letters (3-25)");
        return false;
    }

    showSuccess(firstName);
    return true;

}

function validateLastName(){

    let value = lastName.value.trim();

    let regex = /^[A-Za-z]{3,25}$/;

    if(value===""){
        showError(lastName,"Last name is required");
        return false;
    }

    if(!regex.test(value)){
        showError(lastName,"Only letters (3-25)");
        return false;
    }

    showSuccess(lastName);
    return true;

}

function validateUsername(){

    let value = username.value.trim();

    let regex = /^[A-Za-z0-9_]{5,15}$/;

    if(value===""){
        showError(username,"Username is required");
        return false;
    }

    if(!regex.test(value)){
        showError(username,"5-15 letters, numbers or _");
        return false;
    }

    showSuccess(username);
    return true;

}

function validateEmail(){

    let value = email.value.trim();

    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(value===""){
        showError(email,"Email is required");
        return false;
    }

    if(!regex.test(value)){
        showError(email,"Invalid email");
        return false;
    }

    showSuccess(email);
    return true;

}

function validatePhone(){

    let value = phone.value.trim();

    let regex = /^[6-9][0-9]{9}$/;

    if(value===""){
        showError(phone,"Phone number is required");
        return false;
    }

    if(!regex.test(value)){
        showError(phone,"Enter valid 10 digit number");
        return false;
    }

    showSuccess(phone);
    return true;

}

dob.addEventListener("change", validateDob);
password.addEventListener("blur", validatePassword);
confirmPassword.addEventListener("input", validateConfirmPassword);
address.addEventListener("blur", validateAddress);
city.addEventListener("input", validateCity);
state.addEventListener("input", validateState);
country.addEventListener("change", validateCountry);
pincode.addEventListener("input", validatePincode);

function validateDob(){

    let value = dob.value;

    if(value===""){
        showError(dob,"Select your date of birth");
        return false;
    }

    let birth = new Date(value);
    let today = new Date();

    let age = today.getFullYear() - birth.getFullYear();

    let month = today.getMonth() - birth.getMonth();

    if(month < 0 || (month===0 && today.getDate() < birth.getDate())){
        age--;
    }

    if(age < 18){
        showError(dob,"Age must be 18 or above");
        return false;
    }

    showSuccess(dob);
    return true;

}

function validatePassword(){

    let value = password.value;

    let regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if(value===""){
        showError(password,"Password is required");
        return false;
    }

    if(!regex.test(value)){
        showError(password,"Weak password");
        return false;
    }

    showSuccess(password);
    return true;

}

function validateConfirmPassword(){

    if(confirmPassword.value===""){
        showError(confirmPassword,"Confirm your password");
        return false;
    }

    if(confirmPassword.value!==password.value){
        showError(confirmPassword,"Passwords do not match");
        return false;
    }

    showSuccess(confirmPassword);
    return true;

}

function validateAddress(){

    let value = address.value.trim();

    if(value.length < 20){
        showError(address,"Minimum 20 characters required");
        return false;
    }

    showSuccess(address);
    return true;

}

function validateCity(){

    let regex = /^[A-Za-z ]+$/;

    if(city.value.trim()===""){
        showError(city,"Enter city");
        return false;
    }

    if(!regex.test(city.value.trim())){
        showError(city,"Only letters allowed");
        return false;
    }

    showSuccess(city);
    return true;

}

function validateState(){

    let regex = /^[A-Za-z ]+$/;

    if(state.value.trim()===""){
        showError(state,"Enter state");
        return false;
    }

    if(!regex.test(state.value.trim())){
        showError(state,"Only letters allowed");
        return false;
    }

    showSuccess(state);
    return true;

}

function validateCountry(){

    if(country.value===""){
        showError(country,"Select country");
        return false;
    }

    showSuccess(country);
    return true;

}

function validatePincode(){

    let regex = /^[0-9]{6}$/;

    if(!regex.test(pincode.value.trim())){
        showError(pincode,"Enter valid pincode");
        return false;
    }

    showSuccess(pincode);
    return true;

}

form.addEventListener("submit",function(e){

    e.preventDefault();

    let valid = true;

    if(!validateFirstName()) valid=false;
    if(!validateLastName()) valid=false;
    if(!validateUsername()) valid=false;
    if(!validateEmail()) valid=false;
    if(!validatePhone()) valid=false;
    if(!validateDob()) valid=false;
    if(!validatePassword()) valid=false;
    if(!validateConfirmPassword()) valid=false;
    if(!validateAddress()) valid=false;
    if(!validateCity()) valid=false;
    if(!validateState()) valid=false;
    if(!validateCountry()) valid=false;
    if(!validatePincode()) valid=false;

    if(!document.getElementById("terms").checked){
        document.getElementById("termsError").innerText="Accept Terms & Conditions";
        valid=false;
    }else{
        document.getElementById("termsError").innerText="";
    }

    if(!valid) return;

    loadingScreen.style.display="flex";

    setTimeout(function(){

        loadingScreen.style.display="none";
        successModal.style.display="flex";
        form.reset();

        previewImage.src="images/default-avatar.png";
        addressCount.innerText="0";
        strengthBar.style.width="0%";
        strengthText.innerText="Password Strength";

        document.querySelectorAll(".success").forEach(function(item){
            item.classList.remove("success");
        });

    },2000);

});

closeModal.addEventListener("click",function(){

    successModal.style.display="none";

});

