let box1 = document.querySelector(".box1")
let box2 = document.querySelector(".box2")
let rightbuttan = document.querySelector(".rightbuttan")
let leftbuttan = document.querySelector(".leftbuttan")
// let label = document.querySelector("label")
let form = document.querySelector("form")
let labels = document.querySelectorAll("label")
// console.log(labels);
let array = []

for(let i =0; i < labels.length; i++){
    labels[i].addEventListener("click", ()=>{
    let cheakbox = labels[i].querySelector("input")

    let obj ={
        text: labels[i].innerText,
        cheak: cheakbox.checked
    }
    
   array.push(obj)

//    console.log(array)
})
}
leftbuttan.addEventListener("click", ()=>{
 let a = box1.querySelectorAll("input:checked");

 a.forEach(e =>{
    let b = e.parentElement;
    e.checked = false;
    box2.append(b)
    // box2.append(document.createElement("br"));
 })
})

rightbuttan.addEventListener("click", ()=>{
 let a = box2.querySelectorAll("input:checked");

 a.forEach(e =>{
    let b = e.parentElement;
    e.checked = false;
    box1.append(b)
    // box1.append(document.createElement("br"));
 })
})
