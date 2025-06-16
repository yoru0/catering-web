let lastScrollTop = 0;
const navbar = document.querySelector('header');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop && scrollTop > navbar.clientHeight) {
        navbar.classList.add('nav-hidden');
    }
    else if (scrollTop < lastScrollTop) {
        navbar.classList.remove('nav-hidden');
    }
    lastScrollTop = scrollTop;
});

const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});

var errLine = document.getElementById("error-line")
errLine.innerHTML = ""

function validation(e){
    e.preventDefault()

    var nameInput = document.getElementById("name").value;
    var passInput = document.getElementById("pass").value;
    var dobInput = document.getElementById("dob").value;
    var emailInput = document.getElementById("email").value;
    var addressInput = document.getElementById("address").value;
    var genderInput = document.getElementById("gender").value;
    var privacyInput = document.getElementById("privacy").checked;

    var hasUpper = false
    var hasLower = false
    var hasNumber = false
    var hasSymbol = false
    var symbols = ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '_', '+', '-', '=', '{', '}', '[', ']', '|', ':', ';', '<', '>', '?', '/', '~', '.'];


    for (let i = 0; i < passInput.length; i++) {
        if (passInput[i] >= 'A' && passInput[i] <= 'Z') {
            hasUpper = true;
        } else if (passInput[i] >= 'a' && passInput[i] <= 'z') {
            hasLower = true;
        } else if (passInput[i] >= '0' && passInput[i] <= '9') {
            hasNumber = true;
        } else if (symbols.includes(passInput[i])) {
            hasSymbol = true;
        }
    }

    var dateNow = new Date();
    var dateInput = new Date(dobInput);

    var emailArr = emailInput.split('@');


    if (nameInput === "") {
        errLine.innerHTML = "Name must not be empty!";
    } else if (emailInput === "") {
        errLine.innerHTML = "Email must not be empty!";
    } else if (emailArr.length < 2 || emailArr[1] !== "gmail.com") {
        errLine.innerHTML = "Domain email must be with gmail.com!";
    } else if (passInput === "") {
        errLine.innerHTML = "Password must not be empty!";
    } else if (!hasUpper) {
        errLine.innerHTML = "Password must contain at least 1 uppercase letter!";
    } else if (!hasLower) {
        errLine.innerHTML = "Password must contain at least 1 lowercase letter!";
    } else if (!hasNumber) {
        errLine.innerHTML = "Password must contain at least 1 number!";
    } else if (!hasSymbol) {
        errLine.innerHTML = "Password must contain at least 1 symbol!";
    } else if (passInput.length < 8) {
        errLine.innerHTML = "Password length must be 8 characters or more!";
    } else if (addressInput === "") {
        errLine.innerHTML = "Address must not be empty!";
    } else if (dobInput === "") {
        errLine.innerHTML = "Date of birth must not be empty!";
    } else if (dateInput > dateNow) {
        errLine.innerHTML = "Invalid date of birth!";
    } else if (genderInput === "") {
        errLine.innerHTML = "Gender must not be empty!";
    } else if (!privacyInput) {
        errLine.innerHTML = "You must agree to the terms and privacy policy!";
    } else {
        errLine.innerHTML = "";
        alert("Successful Register!");
    }
}