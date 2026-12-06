const SQUARE_COUNT=3;
const TIMER_SPEED=10;
const SPEED=2;
const box = document.querySelector("#box");

const firstSquare= document.querySelector("#square");

firstSquare.style.left="225px"; //width/2 - bowwidth/2
firstSquare.style.top= "175px";

firstSquare.addEventListener("click", ()=>{
    alert("OMG YOU CLCIKED ME");
});

firstSquare.addEventListener("mouseover", ()=>{
    firstSquare.style.backgroundColor = getColor();
});

for(let i=0; i<SQUARE_COUNT; i++){
    let square= document.createElement("img");
    square.src="laughing_man.jpg";
    square.alt="Catch the laughing man";
    square.className="square";
    square.style.left="225px";
    square.style.top="175px";
    square.addEventListener("mouseover", ()=>{
    square.src = "orochimaru.jpg";
    });

    square.addEventListener("mouseout", ()=>{
    square.src = "laughing_man.jpg";
    }); 
    box.appendChild(square);
}

Array.from(box.children).forEach(
    (element) =>{
        let dx = SPEED * (Math.random()*2-1);
        let dy = SPEED * (Math.random()*2-1);
        let x = parseInt(element.style.left);
        let y = parseInt(element.style.top);
        setInterval(()=>{
            if(x<=0 || x  >=450){
                dx*=-1;
            }
            if(y<=0 || y  >=350){
                dy*=-1;
            }
            x = x + dx;
            y = y + dy;
            // Left and right walls
            if(x <= 0 || x >= box.clientWidth - element.offsetWidth){
            dx = -dx;
            x = Math.max(0, Math.min(x, box.clientWidth - element.offsetWidth));
            element.style.borderColor = getColor();
            element.style.backgroundColor = getColor();
        }

            // Top and bottom walls
            if(y <= 0 || y >= box.clientHeight - element.offsetHeight){
                dy = -dy;
                y = Math.max(0, Math.min(y, box.clientHeight - element.offsetHeight));
                element.style.borderColor = getColor();
                element.style.backgroundColor = getColor();
            }
            element.style.left = x + "px";
            element.style.top = y + "px";

        },TIMER_SPEED);
    }
);
function getColor(){
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);

    return "rgb(" + r + "," + g + "," + b + ")";
}