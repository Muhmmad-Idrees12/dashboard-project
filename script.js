
const humburger =document.querySelector(".humburger");
const slideBar = document.querySelector(".slide-bar");
const closeBtn = document.querySelector(".close-btn");

humburger.addEventListener("click", ()=>{
    slideBar.classList.add("active");
});
closeBtn.addEventListener("click", ()=>{
    slideBar.classList.remove("active");
});