//this addition regards gameTimeout that stops the game after a set time

//import { stopGame} from './timer.js';

//startTimer(); // ✅ Output: "Timer started!"


//button to start game
var funBtn=document.getElementById("start")
funBtn.addEventListener("click", game1)


function game1(){game}//func holding the game

var game = document.addEventListener("click", ()=> {//the game
//first let's get the canvas and context
const canvas=document.querySelector("canvas") //canvas did not need an id; maybe b/s there's only one
const context=canvas.getContext("2d");





function posGenerator(min, max){
    min=Math.ceil(min)
    max=Math.floor(max)    
    return Math.floor(Math.random()*(max-min+1)+min);
    }

var midX=posGenerator(0, canvas.width)
//var midX=canvas.width/2

//now let's declare the ball, paddle & player & their starting values
let ball={x:midX, y:0, speedX:1, speedY: 5}//why is the ball a var, but the paddle a const?
const paddle={x:midX-50, y:canvas.height-50, len:100, direction: 0}
const player={hits:0, hightscore:0}

function gameTimeout(){
        setTimeout(()=>ball.speedX=0,100);//pauses ball movement
        setTimeout(()=>ball.speedY=0,100);
        setTimeout(()=>alert("You timed out; please press refresh button."),200);
        funBtn.innerHTML="Refresh to play again";
    }
const render=()=> {
function createBall(color){       
        //context.arc(ball.x, ball.y, 5, 0, Math.PI*2);
         context.fillStyle=color
         context.fill()
         context.stroke()
        }
    paddle.x=paddle.x+paddle.direction;
   ///----start here----------------------
    if (player.hits<4){   
        createBall("yellow")     
        ball.x=ball.x+ball.speedX;//I can control hits
        ball.y=ball.y+ball.speedY;
        
        canvas.style.backgroundColor=localStorage.getItem("bgcolor")//initial color    
        if(player.hits>2 && player.hits<4){
            funBtn.innerHTML="winning"; //change one
            createBall('blue')//don't forget to create the func
            canvas.style.backgroundColor="green"//change two          
        };
   }
    else { 
        ball.x=ball.x+ball.speedX;
        ball.y=ball.y+ball.speedY; 
       // canvas.style.backgroundColor="blue" //change three
       if (player.hits>5){funBtn.innerHTML="who let the dogs out";
        createBall('red')//don't forget to create the func
        gameTimeout();
        //setTimeout(()=>document.location.reload(),300);//reloads game 
        let orange =canvas.style.backgroundColor="orange" //change four
        localStorage.setItem("bgcolor", orange);
       }
        };
    //----end here-------------------------------
    

    if (ball.x <0 || ball.x > canvas.width){ball.speedX=-ball.speedX;}//left right bounce
    if (ball.y <0){ball.speedY=-ball.speedY;} // bounce off top
    if (ball.y > paddle.y){//this conditional controls ball/paddle interaction
        const isLeftOfPaddle =ball.x < paddle.x;
        const isRightOfPaddle=ball.x> paddle.x + paddle.len;
        if (isLeftOfPaddle || isRightOfPaddle){//if ball passes paddle, game restarts
            ball={x:midX, y:0, speedX:4, speedY: 5};
            player.hits=0 ;    //effectively restarts scoring 
            }
        else{ball.speedY=-ball.speedY;
            const midPaddle=paddle.x+(paddle.len/2);
            ball.speedX=.1 * (ball.x-midPaddle);
            player.hits++;
            player.hightscore=localStorage.setItem("highscore", player.hits) ;
            

            if (player.hits>player.highscore){player.highscore=player.hits;}
            }
        }
    //clear prev drawing
    context.clearRect(0,0, canvas.width, canvas.height);
    context.beginPath();

    //turning to the ball
    function createBall(color){       
        context.arc(ball.x, ball.y, 5, 0, Math.PI*2);
         context.fillStyle=color
         context.fill()
         context.stroke()
        }
    function newElement(ele, text, hue){
        const el=document.createElement(ele)
        el.innerHTML=text
        el.style.color=hue
        document.body.appendChild(el)
        }
        //calling newElement to create two element, paraOne & paraTwo
    //var paraOne=newElement("p",  "I was created in a func", "green" )


 //calling newElement to create two element, paraOne & paraTwo
 createBall("purple")
    





    //paddle--------------------
    context.moveTo(paddle.x, paddle.y); //where is paddleY defined?
    context.lineTo(paddle.x + paddle.len, paddle.y);

    //draw ball & paddle
    context.stroke();

    //draw hit count and high score
    context.font="20px sans-serif";
    context.fillText("Hits: " + player.hits, 20, paddle.y+30);
    context.fillText("High score: " + player.hightscore, canvas.width-140, player.y+30);
    
    //continue animation
    requestAnimationFrame(render)
}

//event handlers
document.addEventListener("keydown", e=>{//moves paddle left & right
    if (e.code=="ArrowLeft"){paddle.direction=-5;}
    if (e.code=="ArrowRight"){paddle.direction=5;}
    });
document.addEventListener("keyup", ()=> {paddle.direction=0;});//stops paddle

requestAnimationFrame(render)
})

