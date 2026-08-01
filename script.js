// Sections
const hero = document.getElementById("hero");
const letter = document.getElementById("letter");
const gallery = document.getElementById("gallery");
const counter = document.getElementById("counter");
const final = document.getElementById("final");

// Buttons
const gift = document.getElementById("gift");
const next = document.getElementById("next");
const loveBtn = document.getElementById("loveBtn");
const finalBtn = document.getElementById("finalBtn");

// Music
const music = document.getElementById("bgMusic");

// Love Letter
const message = `My Dearest Manita ❤️

Happy Girlfriend's Day, my love.

I don't know if words will ever be enough to explain how much you truly mean to me.

Since you came into my life, every day has become brighter.

Your smile makes me happy.

Your voice gives me peace.

Your love gives me strength.

Thank you for always being with me.

Thank you for making beautiful memories with me.

I promise to respect you,
support you,
care for you,
and love you forever.

No matter what happens...

I will always choose you.

I Love You So Much ❤️

Forever Yours,

Bishes ❤️`;

let i = 0;

gift.onclick = () => {
    hero.classList.add("hidden");
    letter.classList.remove("hidden");
    music.play().catch(()=>{});
    typing();
}

function typing(){
    if(i < message.length){
        document.getElementById("typing").innerHTML += message.charAt(i);
        i++;
        setTimeout(typing,35);
    }
}

next.onclick = ()=>{
    letter.classList.add("hidden");
    gallery.classList.remove("hidden");
}

loveBtn.onclick = ()=>{
    gallery.classList.add("hidden");
    counter.classList.remove("hidden");
}

finalBtn.onclick = ()=>{
    counter.classList.add("hidden");
    final.classList.remove("hidden");
}

// Relationship Counter
const startDate = new Date("2025-11-01");

function updateCounter(){
    const now = new Date();
    let diff = now - startDate;
    let days = Math.floor(diff/(1000*60*60*24));
    let hours = Math.floor(diff/(1000*60*60))%24;
    let minutes = Math.floor(diff/(1000*60))%60;
    let seconds = Math.floor(diff/1000)%60;
    document.getElementById("time").innerHTML=
    `${days} Days ❤️ ${hours} Hours ❤️ ${minutes} Minutes ❤️ ${seconds} Seconds`;
}

setInterval(updateCounter,1000);
updateCounter();

// Floating Hearts
setInterval(()=>{
    const heart=document.createElement("div");
    heart.innerHTML="❤️";
    heart.style.position="fixed";
    heart.style.left=Math.random()*100+"vw";
    heart.style.bottom="-30px";
    heart.style.fontSize=(20+Math.random()*30)+"px";
    heart.style.animation="float 6s linear";
    document.body.appendChild(heart);
    setTimeout(()=>{ heart.remove(); },6000);
},350);

// Floating Animation
const style=document.createElement("style");
style.innerHTML=`
@keyframes float{
    0%{ transform:translateY(0); opacity:1; }
    100%{ transform:translateY(-110vh); opacity:0; }
}`;
document.head.appendChild(style);

// Auto Gallery Scroll
const slider=document.querySelector(".slider");
setInterval(()=>{
    slider.scrollBy({ left:280, behavior:"smooth" });
    if(slider.scrollLeft+slider.clientWidth>=slider.scrollWidth){
        slider.scrollTo({ left:0, behavior:"smooth" });
    }
},2500);

document.addEventListener("click", () => {
    document.getElementById("bgMusic").play();
}, { once: true });
