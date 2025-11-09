const btn = document.querySelectorAll(".btn")
let input = document.querySelector(".input");
const equal_btn = document.querySelector(".equal-btn");
const sound = document.querySelector(".sound");
const delsound = document.querySelector(".delsound");
const esound = document.querySelector(".esound");
const csound = document.querySelector(".csound");


let histry_arr = [];

let track = ""
// console.log(track);

btn.forEach((val) => {
    val.addEventListener("click",() => {
        if(val.innerHTML === "="){
            esound.currentTime = 0; 
            esound.play();
            // console.log(track);
            // console.log(true);
        }
        else if(val.innerHTML === "Del"){
            input.value = ""
            delsound.currentTime = 0; 
            delsound.play();
        }
        else if(val.innerHTML === "C"){
            csound.currentTime = 0; 
            csound.play();
           let input_val = input.value;
           let new_str = input_val.slice(0,input_val.length-1);
           input.value = new_str
        }
        else{
            input.value += val.innerHTML
            track += val.innerHTML
            sound.currentTime = 0; 
            sound.play();
        }

    })
})

equal_btn.addEventListener("click",() => {
    if(input.value === "1245"){
        console.log("done");

    }
    else{
        eval_val = eval(input.value)
        input.value = eval_val
    }
    
})
