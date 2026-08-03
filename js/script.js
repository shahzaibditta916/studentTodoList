const form = document.getElementById("studentForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const courseInput = document.getElementById("course");

const table = document.getElementById("studentTable");

let editRow = null;

function showError(input, message) {

    input.nextElementSibling.innerText = message;

}

function clearError(input) {

    input.nextElementSibling.innerText = "";

}

function validateName() {

    const value = nameInput.value.trim();

    if(value===""){
        showError(nameInput,"Full Name is required");
        return false;
    }

    clearError(nameInput);
    return true;
}

function validateEmail(){

    const value=emailInput.value.trim();

    const pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(value===""){
        showError(emailInput,"Email is required");
        return false;
    }

    if(!pattern.test(value)){
        showError(emailInput,"Invalid Email");
        return false;
    }

    clearError(emailInput);
    return true;
}

function validatePhone(){

    const value=phoneInput.value.trim();

    const pattern=/^[0-9]{11}$/;

    if(value===""){
        showError(phoneInput,"Phone Number required");
        return false;
    }

    if(!pattern.test(value)){
        showError(phoneInput,"Phone must contain 11 digits");
        return false;
    }

    clearError(phoneInput);
    return true;
}

function validateCourse(){

    const value=courseInput.value.trim();

    if(value===""){
        showError(courseInput,"Course Name required");
        return false;
    }

    clearError(courseInput);
    return true;
}

function clearForm(){

    form.reset();

    clearError(nameInput);
    clearError(emailInput);
    clearError(phoneInput);
    clearError(courseInput);
}

form.addEventListener("submit",function(e){

    e.preventDefault();

    const validName=validateName();
    const validEmail=validateEmail();
    const validPhone=validatePhone();
    const validCourse=validateCourse();

    if(!(validName && validEmail && validPhone && validCourse)){
        return;
    }

    if(editRow===null){

        const row=document.createElement("tr");

        row.innerHTML=`

        <td>${nameInput.value}</td>

        <td>${emailInput.value}</td>

        <td>${phoneInput.value}</td>

        <td>${courseInput.value}</td>

        <td>

            <button class="btn btn-warning btn-sm edit">
            Edit
            </button>

            <button class="btn btn-danger btn-sm delete">
            Delete
            </button>

        </td>

        `;

        table.appendChild(row);

    }else{

        editRow.cells[0].innerText=nameInput.value;
        editRow.cells[1].innerText=emailInput.value;
        editRow.cells[2].innerText=phoneInput.value;
        editRow.cells[3].innerText=courseInput.value;

        editRow=null;

    }

    clearForm();

});

table.addEventListener("click",function(e){

    if(e.target.classList.contains("delete")){

        e.target.parentElement.parentElement.remove();

    }

    if(e.target.classList.contains("edit")){

        editRow=e.target.parentElement.parentElement;

        nameInput.value=editRow.cells[0].innerText;
        emailInput.value=editRow.cells[1].innerText;
        phoneInput.value=editRow.cells[2].innerText;
        courseInput.value=editRow.cells[3].innerText;

    }

});

nameInput.addEventListener("keyup",validateName);
emailInput.addEventListener("keyup",validateEmail);
phoneInput.addEventListener("keyup",validatePhone);
courseInput.addEventListener("keyup",validateCourse);