const menuButton = document.querySelector(".menu-toggle");
const menuLinks= document.querySelector(".nav-links");

const links = menuLinks.querySelectorAll("a");


menuButton.addEventListener("click",function() {
    console.log("The button was clicked");
    menuLinks.classList.toggle("active");

});

links.forEach(function(links){
    links.addEventListener("click", function(){
        menuLinks.classList.remove("active");
    })
})
