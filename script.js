const button = document.querySelector("button")
const red = document.querySelector(".box1")
const yellow = document.querySelector(".box2")
const green = document.querySelector(".box3")

let logic = () =>{
    red.style.background = "red"

    setTimeout(()=>{
        red.style.background = "white"
        yellow.style.background = "yellow"
    },2000)


setTimeout(()=>{
        yellow.style.background = "white"
        green.style.background = "green"
    },4000)
};
button.addEventListener("click", ()=>{
    logic()
    setInterval(() =>{
        green.style.background = "white"
        logic()
    },6000);
});



