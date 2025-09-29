let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#resetBtn");
let win = document.querySelector("#winnermsg");
let wish = document.querySelector("#wish");
let count = 0 ;

let turn0 = false ;

let winPatterns = [
  [0, 1, 2],  
  [3, 4, 5],  
  [6, 7, 8],  
  [0, 3, 6],  
  [1, 4, 7],  
  [2, 5, 8],
  [0, 4, 8],  
  [2, 4, 6]   
];


boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if(turn0==true){
        box.innerText="O";
    turn0 = false ;
    }
    else{
        box.innerText="X";
        turn0 = true ;
    }
    count += 1 ;
     box.disabled=true ;
     checkwinner();
  });
});
const checkwinner = () => {
  for (let pattern of winPatterns) {
    let p0 = boxes[pattern[0]].innerText;
    let p1 = boxes[pattern[1]].innerText;
    let p2 = boxes[pattern[2]].innerText;

    if (p0 !== "" && p1 !== "" && p2 !== "") {
      if (p0 === p1 && p1 === p2) {
        
        if(p0=='X'){
          wish.innerText ="Congratulations !!!";
          win.innerText=" Player one is winner ";

        }else{
            wish.innerText ="Congratulations !!!";
             win.innerText=" Player two is winner ";

        }
          boxes.forEach(box => box.disabled = true);
      }else {if(count==9){
        win.innerText="It's a draw! 🤝";
      }
    }
    }
  }
};


let resetbutton = document.querySelector("#reset");
 
resetbutton.addEventListener("click",()=>{
  boxes.forEach(box => {
    box.disabled = false ;
    box.innerText="";
    
  });
})
