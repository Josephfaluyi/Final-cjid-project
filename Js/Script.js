// HAMBURGER MENU

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", function(){

if(navLinks.style.display === "flex"){

navLinks.style.display = "none";

}

else{

navLinks.style.display = "flex";

}

});


// SMOOTH SCROLL

document.getElementById("explore-btn").addEventListener("click", function(){

document.getElementById("journey").scrollIntoView({

behavior: "smooth"

});

});


// CONTACT FORM ALERT

document.getElementById("contact-form").addEventListener("submit", function(e){

e.preventDefault();

alert("Thank you for your message!");

});