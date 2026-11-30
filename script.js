const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>mainNav.classList.remove("open")));

const modal=document.getElementById("infoModal");
const modalTitle=document.getElementById("modalTitle");
const modalInitials=document.getElementById("modalInitials");
document.querySelectorAll(".candidate button").forEach(button=>{
  button.addEventListener("click",()=>{
    const name=button.dataset.name;
    modalTitle.textContent=name;
    modalInitials.textContent=name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase();
    modal.classList.add("show");
  });
});
function closeModal(){modal.classList.remove("show")}
document.getElementById("closeModal").addEventListener("click",closeModal);
modal.querySelector(".modal-shade").addEventListener("click",closeModal);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
