const overlay = document.querySelector('#overlay');
const open_menu = document.querySelector('#open-menu');
const hamburger = document.querySelector('#hamburger');
const close = document.querySelector('#close');

open_menu.addEventListener("click",()=>{
    overlay.classList.toggle('hidden');
    overlay.classList.add
    if(!overlay.classList.contains('hidden')){
        close.classList.add("block")
        close.classList.remove("hidden")
        hamburger.classList.remove("block")
        hamburger.classList.add("hidden")
    }else{
        close.classList.remove("block")
        close.classList.add("hidden")
        hamburger.classList.add("block")
        hamburger.classList.remove("hidden")
    }
})
