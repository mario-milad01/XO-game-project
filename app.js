let selectedPlayerId=0;
let colNumber=0;
let rowNumber=0;
const playerConfigOverlayElement = document.getElementById('config-overlay');
const backdropElement = document.getElementById('backdrop');
const formElement = document.querySelector('form');
const editPlayer1BtnElement = document.getElementById('edit-player-1-btn');
const editPlayer2BtnElement = document.getElementById('edit-player-2-btn');
const cancelConfigBtnElement = document.getElementById('cancel-config-btn');
const errorMessageElement=document.getElementById('error_message');
const startNewGameElement=document.getElementById('start_new_Game');
const gameBoardElement=document.getElementById('game');
const warningMessage=document.getElementById('empty-names-fields');
const gameFieldElements=document.querySelectorAll('#game-board li');
const activePlayerName=document.getElementById('active-player-name');
const winnerName=document.getElementById('winner-name');
const gameResult=document.getElementById('game-over');
const playersName=[ 
    {
        name:'',
        symbol:'X'
    },
    {
        name:'',
        symbol:'O'
    },
];
const gameData=[
    [0,0,0],
    [0,0,0],
    [0,0,0]
];
let activePlayer=0;
let flag=0;
let drawFlag=0;
let gameOverFlag=0;
editPlayer1BtnElement.addEventListener('click', openPlayerConfig);
editPlayer2BtnElement.addEventListener('click', openPlayerConfig);

cancelConfigBtnElement.addEventListener('click', closePlayerConfig);
backdropElement.addEventListener('click', closePlayerConfig);

formElement.addEventListener('submit', savePlayerConfig);

function openPlayerConfig(event) {
    selectedPlayerId = +event.target.dataset.playerid;
    playerConfigOverlayElement.style.display = 'block';
    backdropElement.style.display = 'block';
}

function closePlayerConfig() {
  playerConfigOverlayElement.style.display = 'none';
  backdropElement.style.display = 'none';
  formElement.firstElementChild.classList.remove('error');
  errorMessageElement.textContent='';
  errorMessageElement.classList.remove('error_message');
  document.getElementById('playername').value='';
}


function savePlayerConfig(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const enteredPlayername = formData.get('playername').trim();
    if(!enteredPlayername){
        event.target.firstElementChild.classList.add('error');
        errorMessageElement.textContent='Please enter a valid name!';
        errorMessageElement.classList.add('error_message');
        return;
    }
    const playerInfoUpdated=document.getElementById('player-'+selectedPlayerId+'-info');
    playerInfoUpdated.children[1].textContent=enteredPlayername;
    playersName[selectedPlayerId-1].name=enteredPlayername;
    closePlayerConfig(); 
}
function startNewGame(){
    
    if((!playersName[0].name) || (!playersName[1].name)){
        warningMessage.style.display='block';
        warningMessage.textContent='Please enter players names first !'
    }
    else{
        warningMessage.style.display='none';
        gameBoardElement.style.display='block'
        activePlayerName.textContent=playersName[activePlayer].name;
    }
    
}
startNewGameElement.addEventListener('click',startNewGame);

function selectGameField(event){
    if(event.target.tagName==='LI' && gameOverFlag==0){//to avoid gaps
        colNumber=event.target.dataset.col;
        rowNumber=event.target.dataset.row;
        
        if(gameData[rowNumber-1][colNumber-1]>0){
            alert('please select an empty field! ')
            return;
        }
        event.target.textContent=playersName[activePlayer].symbol;
        event.target.classList.add('disabled');
        gameData[rowNumber-1][colNumber-1]=activePlayer+1;
        checkGmaeWinner();//0==>no winner,1==>winner
        if(flag===1){
            gameResult.style.display='block';
            gameOverFlag=1;
            return;
        }
        else if(drawFlag===9){
            gameResult.children[0].textContent='DRAW';
            gameResult.style.display='block';
            gameOverFlag=1;
        }
        switchPlayer();
        activePlayerName.textContent=playersName[activePlayer].name;
    }
    else if(gameOverFlag==1){
        for(const notSelectedField of gameFieldElements){
            if(notSelectedField.textContent===''){
                notSelectedField.classList.remove('disabled');
                notSelectedField.style.cursor='default';
            }
        }
    }
    else{return;}
    startNewGameElement.addEventListener('click',restartGame)
}
console.log(winnerName.textContent);
function switchPlayer(){
    if(activePlayer===0){
        activePlayer=1;    
    }
    else if(activePlayer===1){
        activePlayer=0;
    }
}

for(const gameFieldElement of gameFieldElements){
    gameBoardElement.addEventListener('click',selectGameField);
}

function checkGmaeWinner(){
    drawFlag++;
    for(let i=0;i<3;i++){
        if(gameData[i][0]===1 && gameData[i][1]===1 && gameData[i][2]===1){
            winnerName.textContent=playersName[0].name;
            flag=1;
            break;
        }
        else if(gameData[i][0]===2 && gameData[i][1]===2 && gameData[i][2]===2){
            winnerName.textContent=playersName[1].name;
            flag=1;
            break;
        }
    }
    for(let i=0;i<3;i++){
        if(gameData[0][i]===1 && gameData[1][i]===1 && gameData[2][i]===1){
            winnerName.textContent=playersName[0].name;
            flag=1;
            break;
        }
        else if(gameData[0][i]===2 && gameData[1][i]===2 && gameData[2][i]===2){
            winnerName.textContent=playersName[1].name;
            flag=1;
            break;
        }
    }
    if(flag===0 && gameData[0][0]===1 && gameData[1][1]===1 && gameData[2][2]===1){
        winnerName.textContent=playersName[0].name;
        flag=1;
    }
    else if(flag===0 && gameData[0][2]===1 && gameData[1][1]===1 && gameData[2][0]===1){
        winnerName.textContent=playersName[0].name;
        flag=1;
    }
    else if(flag===0 && gameData[0][2]===2 && gameData[1][1]===2 && gameData[2][0]===2){
        winnerName.textContent=playersName[1].name;
        flag=1;
    }
    else if(flag===0 && gameData[0][0]===2 && gameData[1][1]===2 && gameData[2][2]===2){
            winnerName.textContent=playersName[1].name;
            flag=1;
    } 
}
function restartGame(){
    drawFlag=0;
    flag=0;
    activePlayer=0;
    gameOverFlag=0;
    gameResult.style.display='none';
    
    for(let i=0;i<3;i++){
        for(let j=0;j<3;j++){
            gameData[i][j]=0;
        }
    }
    activePlayerName.textContent=playersName[activePlayer].name;
    for(const deletedElement of gameFieldElements){
        deletedElement.textContent='';
        deletedElement.classList.remove('disabled');
    }
   winnerName.textContent='';
    
}