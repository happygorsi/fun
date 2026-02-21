
const yes = document.querySelector('.yes-btn')
const no = document.querySelector('#noBtn')

yes.addEventListener('click', function(){
    document.querySelector('.question').innerHTML = "DHANYEVAAD BRO ❤️ Jaldi lagvao"
})

no.addEventListener("mouseover",moveButton)
no.addEventListener("mouseenter",moveButton)
no.addEventListener("click",moveButton)

function moveButton (){
    let x = Math.random() * 300 -150;
    let y = Math.random() * 300 -150;

    no.style.transform = `translate(${x}px, ${y}px)`;
}
// dcqe