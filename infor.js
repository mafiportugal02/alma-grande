//-------------------------------------------Intro - Screen Splash-------------------------------------------
const splash = document.querySelector('.splash');
document.addEventListener('DOMContentLoaded', (e)=>{
    setTimeout(()=>{

        //splash.setAttribute("style", "display:none");
        splash.classList.add('display-none');
    }, 1800); //2000
})

//////////////////////////////////////////////////////////////////
/////////////////////BOTÃO DE INFORMAÇÃO/////////////////////////
////////////////////////////////////////////////////////////////
function openNav() {
    document.getElementById("info").style.height = "100%";
}
function closeNav() {
    document.getElementById("info").style.height = "0%";
}
