console.log("ConvertWave Loaded Successfully");

document.addEventListener("DOMContentLoaded", function () {

    welcomeMessage();

    searchConverter();

    animateStats();

    setupTheme();

});

function welcomeMessage(){
    console.log("Welcome to ConvertWave");
}

function searchConverter(){

    const searchInput=document.querySelector(".search-box input");

    if(!searchInput) return;

    searchInput.addEventListener("keyup",function(){

        const value=this.value.toLowerCase();

        document.querySelectorAll(".converter-card").forEach(function(card){

            if(card.innerText.toLowerCase().includes(value)){
                card.style.display="block";
            }else{
                card.style.display="none";
            }

        });

    });

}

function animateStats(){

    document.querySelectorAll(".stat-card h1").forEach(function(stat){

        const finalText=stat.innerText;

        const number=parseInt(finalText.replace(/\D/g,""));

        if(isNaN(number)) return;

        let count=0;

        const timer=setInterval(function(){

            count++;

            if(count>=number){

                stat.innerText=finalText;

                clearInterval(timer);

            }else{

                if(finalText.includes("%")){
                    stat.innerText=count+"%";
                }else if(finalText.includes("K+")){
                    stat.innerText=count+"K+";
                }else{
                    stat.innerText=count;
                }

            }

        },20);

    });

}

function setupTheme(){

    const button=document.getElementById("themeToggle");

    if(!button) return;

    button.addEventListener("click",function(){

        document.body.classList.toggle("light-mode");

        if(document.body.classList.contains("light-mode")){
            button.innerText="🌙 Dark Mode";
        }else{
            button.innerText="☀️ Light Mode";
        }

    });

}

// ================================
// Scroll To Top Button
// ================================

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){
        scrollTopBtn.style.display = "block";
    }else{
        scrollTopBtn.style.display = "none";
    }

});

scrollTopBtn.addEventListener("click", function(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

// ================================
// Mobile Hamburger Menu
// ================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function(){

    navLinks.classList.toggle("active");

});