const ATTACK_VALUE = 10;
const MONSTER_ATTACK_VALUE = 14;
const STRONG_ATTACK_VALUE = 17;
const HEAL_VALUE = 20;

const MODE_ATTACK = "ATTACK";
const MODE_STRONG_ATTACK = "STRONG_ATTACK";
const LOG_EVENT= "PLAYER_ATTACK";
const LOG_EVENTS = "PLAYER_STRONG_ATTACK";
const LOG_EVENTM = "MONSTER_ATTACK";
const LOG_EVENTH = "PLAYER_HEAL";
const LOG_EVENTG = "GAME_OVER";

 let battleLog = [];
 let lastLoggedEntry;

function getMaxLifeValues(){
    const enteredValue = prompt("Choose maximum life for you and the monster","100");

    const parsedValue = parseInt(enteredValue);

    if (isNaN(parsedValue) || parsedValue <= 0) {
        throw { message: "Invalid user input, not a number!" };
    }
    return parsedValue;
}

let chosenMaxLife;
try {
    chosenMaxLife = getMaxLifeValues();
} catch (error) {
    console.log(error);
    chosenMaxLife = 100;
    alert("You entered something wrong, default value of 100 was used.");
}

    let currentMonsterHealth = chosenMaxLife;
    let currentPlayerHealth = chosenMaxLife;
    let hasBonusLife = true;

   
    adjustHealthBars(chosenMaxLife);


function writeToLog(event,value,finalMonsterHealth,finalPlayerHealth){
    let logEntry= {
            event: event,
            value: value,
            finalMonsterHealth : currentMonsterHealth,
            finalPlayerHealth : currentPlayerHealth
        };
    if(event === LOG_EVENT){
        logEntry.target = "MONSTER";
        }
        else if(event ===LOG_EVENTS){logEntry.target = "MONSTER";
    }
    else if(event ===LOG_EVENTM){
        logEntry.target = "PLAYER";}
    else if(event ===LOG_EVENTH){
        logEntry.target = "PLAYER";}
    battleLog.push(logEntry);
    }

function reset() {
    currentMonsterHealth = chosenMaxLife;
    currentPlayerHealth = chosenMaxLife;
    resetGame(chosenMaxLife);
}

function endRound() {
    const initialPlayerHealth = currentPlayerHealth;
    const playerDamage = dealPlayerDamage(MONSTER_ATTACK_VALUE);
    currentPlayerHealth -= playerDamage;
    writeToLog(LOG_EVENTM,playerDamage,currentMonsterHealth,currentPlayerHealth);

    if (currentPlayerHealth <=0 && hasBonusLife) {
    hasBonusLife = false;
    removeBonusLife();
    currentPlayerHealth = initialPlayerHealth;
    setPlayerHealth(initialPlayerHealth);
    alert("you would be dead but the bonus life saved you!");
}

if(currentMonsterHealth <= 0 && currentPlayerHealth >0)
   { 
    alert("You wonn!!!");
    writeToLog(LOG_EVENTG,"PLAYER WON",currentMonsterHealth,currentPlayerHealth);
}
  else if (currentPlayerHealth <= 0 && currentMonsterHealth > 0) {
    alert("you lostttt!!!");
    writeToLog(LOG_EVENTG,"MONSTER WON",currentMonsterHealth,currentPlayerHealth);
  }
  else if (currentPlayerHealth <= 0 && currentMonsterHealth <= 0) {
    alert("you have a draw!!!");
    writeToLog(LOG_EVENTG,"DRAW",currentMonsterHealth,currentPlayerHealth);
  }
 if (currentMonsterHealth <= 0 ||currentPlayerHealth <= 0 ){
   reset();
     }
}

function attackMonster(mode) {
    const maxDamage=mode === MODE_ATTACK ? ATTACK_VALUE : STRONG_ATTACK_VALUE;
    const logEvent=mode === MODE_ATTACK ? LOG_EVENT : LOG_EVENTS;
     const damage = dealMonsterDamage(maxDamage);
    currentMonsterHealth -= damage;

    writeToLog(logEvent,damage,currentMonsterHealth,currentPlayerHealth);
    endRound();
    }

function attackHandler() {
  attackMonster(MODE_ATTACK);
}   

function strongAttackHandler(){
    attackMonster(MODE_STRONG_ATTACK);
}   

function healPlayerHandler()    {
    let healValue;
    if(currentPlayerHealth >= chosenMaxLife- HEAL_VALUE)
      {  alert("You cant heal to more than your max initial health.")
        healValue = chosenMaxLife - currentPlayerHealth;
    }
    else{
        healValue = HEAL_VALUE;
    } increasePlayerHealth(HEAL_VALUE);
    currentPlayerHealth += HEAL_VALUE;
    writeToLog(LOG_EVENTH,healValue,currentMonsterHealth,currentPlayerHealth);
    endRound();
}

function printLogHandler(){
    for(let i=0;i<battleLog.length;i++){
        console.log(battleLog[i]);
    }
}

attackBtn.addEventListener('click', attackHandler);
strongAttackBtn.addEventListener('click', strongAttackHandler);
healBtn.addEventListener('click', healPlayerHandler);
logBtn.addEventListener('click', printLogHandler);