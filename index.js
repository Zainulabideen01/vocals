var tip = document.querySelector(".screenTip");
var allBtn = document.querySelectorAll("button");
var currentM = document.querySelector(".currentM");



// ADDING CLICK EVENT TO BUTTONS 
allBtn.forEach(btn => {
    btn.addEventListener("click", function() {
    
    
    currentM.textContent = this.getAttribute("title");
    var mainButton = this;
    // getting the exact button that was pressed 
    var buttonTouched = this.textContent;
    // console.log(this);
    keySwitch(buttonTouched);
    buttonAnimation(mainButton);


});
});

// KEYBOARD EVENT

document.addEventListener("keydown", function(event){
    keySwitch(event.key);
    var main = document.querySelector("." + event.key);
    // console.log(main);
    buttonAnimation(main);
});


// FUNCTION TO ADD BUTTON ANIMATION 
function buttonAnimation(main){
    main.classList.add("pressed");
    setTimeout(() => {
      main.classList.remove("pressed");  
    }, 100);
    
}

// FUNCTION USING SWITCH STATEMENT TO VARY BETWEEN KEY PRESSED 
let currentAudio;

function keySwitch(event){

if (currentAudio) {
    currentAudio.pause();
}

switch (event) {
    case "a":
        currentAudio = new Audio('./sounds/badruTamam.mp3');
        currentAudio.play();
        break;
    case "s":
        currentAudio = new Audio('./sounds/cards.mp3');
        currentAudio.play();
        break;

    case "d":
        currentAudio = new Audio('./sounds/Faith.mp3');
        currentAudio.play();
        break;

    case "f":
        currentAudio = new Audio('./sounds/littleOne.mp3');
        currentAudio.play();
        break;

    case "t":
        currentAudio = new Audio('./sounds/God.mp3');
        currentAudio.play();
        break;

    case "j":
        currentAudio = new Audio('./sounds/mursalu.mp3');
        currentAudio.play();
        break;

    case "k":
        currentAudio = new Audio('./sounds/OnlyGod.mp3');
        currentAudio.play();
        break;

    case "l":
        currentAudio = new Audio('./sounds/sunflower.mp3');
        currentAudio.play();
        break;

    case "o":
        currentAudio = new Audio('./sounds/umi.mp3');
        currentAudio.play();
        break;
 
    case "p":
        currentAudio = new Audio('./sounds/umi.mp3');
        currentAudio.play();
        break;
    default:
        console.log(event);
        break;
}

}




// LOOPING THROUGH THE BUTTONS AND ADDING EVENT MOUSE OVER EVENT TO SHOW SCREEN TIP TO BUTTONS 
for (var i = 0; i <= allBtn.length; i++){


allBtn[i].addEventListener("mouseover", function(){

 tip.textContent = this.getAttribute("title");
 tip.style.display = "block";

const buttonRect = this.getBoundingClientRect();
tip.style.left =  `${buttonRect.left + (buttonRect.width*1.5)- (tip.offsetWidth/2)}px` 
// tip.style.left = "10px";
// console.log(tip.style.left);

tip.style.top = `${buttonRect.bottom +10}px`

});




// Removing the SCREEN TIP

allBtn[i].addEventListener("mouseout", function(){
    tip.style.display = "none";
});


}