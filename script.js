const passwordRange = document.getElementById("password-range");
const includesmaLetter = document.getElementById("smallLetters");
const includeCapitaLetter = document.getElementById("capitalLetters");
const includeSymbol = document.getElementById("specialSymbols");
const includeNumbers = document.getElementById("numbers");
const display = document.querySelector(".display")
const btn = document.getElementById("generate");
const smallLetters = 'abcdefghijklmnopqrstuvwxyz';
const capitalLetters = smallLetters.toUpperCase();
const specialSymbols = '*/\()[]{}+*&^%$#@!~?><|_';
const specialNumbers = "1234567890";
const passArray = [];
let incase;


document.querySelector(".showRange").textContent = passwordRange.value;

passwordRange.onchange = () =>{
    document.querySelector(".showRange").textContent = passwordRange.value;
}

function Small(){
    let returnFunction;
    let splitLetters = smallLetters.split('');
    for(let i= splitLetters.length-1; i--;){
        let y = Math.floor(Math.random() * (splitLetters.length));
        [splitLetters[y],splitLetters[i]] = [splitLetters[i],splitLetters[y]];
    }
    returnFunction = splitLetters.join('')
    return returnFunction
}

function Capital(){
    let returnFunction;
    let splitLetters = capitalLetters.split('');
    for(let i= splitLetters.length-1; i--;){
        let y = Math.floor(Math.random() * (splitLetters.length));
        [splitLetters[y],splitLetters[i]] = [splitLetters[i],splitLetters[y]];
    }
    returnFunction = splitLetters.join('')
    return returnFunction
}

function realNumbers(){
    let returnFunction;
    let splitLetters = specialNumbers.split('');
    for(let i= splitLetters.length-1; i--;){
        let y = Math.floor(Math.random() * (splitLetters.length));
        [splitLetters[y],splitLetters[i]] = [splitLetters[i],splitLetters[y]];
    }
    returnFunction = splitLetters.join('')
    return returnFunction
}

function Symbol(){
    let returnFunction;
    let splitLetters = specialSymbols.split('');
    for(let i= splitLetters.length-1; i--;){
        let y = Math.floor(Math.random() * (splitLetters.length));
        [splitLetters[y],splitLetters[i]] = [splitLetters[i],splitLetters[y]];
    }
    returnFunction = splitLetters.join('')
    return returnFunction
}

function tickOptions(){
    if(includesmaLetter.checked && includeCapitaLetter.checked && includeSymbol.checked && includeNumbers.checked){
        passArray.length = 0;
        passArray.push(Small(),Capital(),realNumbers(),Symbol())
    }else if(includesmaLetter.checked && includeCapitaLetter.checked && includeSymbol.checked){
        passArray.length = 0;
        passArray.push(Small(),Capital(),Symbol())
    }else if(includesmaLetter.checked && includeNumbers.checked && includeSymbol.checked){
        passArray.length = 0;
        passArray.push(Small(),realNumbers(),Symbol())
    }else if(includesmaLetter.checked && includeCapitaLetter.checked && includeNumbers.checked){
        passArray.length = 0;
        passArray.push(Small(),Capital(),realNumbers())
    }else if(includeCapitaLetter.checked && includeNumbers.checked && includeSymbol.checked){
        passArray.length = 0;
        passArray.push(Capital(),realNumbers(),Symbol())
    }else if(includeCapitaLetter.checked){
        passArray.length = 0
        passArray.push(Capital())
        if(includeSymbol.checked){
            passArray.length = 0
            passArray.push(Capital(),Symbol())
        }
        if(includesmaLetter.checked){
            passArray.length = 0
            passArray.push(Small(),Capital())
        }
        if(includeNumbers.checked){
            passArray.length = 0
            passArray.push(realNumbers(),Capital())
        }
    }else if(includeSymbol.checked){
        passArray.length = 0
        passArray.push(Symbol(),Symbol(),Symbol(),Symbol())
        if(includesmaLetter.checked){
            passArray.length = 0
            passArray.push(Small(),Symbol())
        }
        if(includeNumbers.checked){
            passArray.length = 0
            passArray.push(realNumbers(),Symbol())
        }
    }else if(includesmaLetter.checked){
        passArray.length = 0
        passArray.push(Small())
        if(includeCapitaLetter.checked){
            passArray.length = 0
            passArray.push(Small(),Capital())
        }
        if(includeNumbers.checked){
            passArray.length = 0
            passArray.push(Small(),realNumbers())
        }
    }else if(includeNumbers.checked){
        passArray.length = 0
        passArray.push(realNumbers(),realNumbers(),realNumbers())
        if(includeCapitaLetter.checked){
            passArray.length = 0
            passArray.push(Small(),Capital())
        }
    }

    incase = passArray.join('');
    let thiscase = incase.split("");
        for(let i= thiscase.length-1; i--;){
            let y = Math.floor(Math.random() * (thiscase.length));
            [thiscase[y],thiscase[i]] = [thiscase[i],thiscase[y]];
        }
    let gotIt = thiscase.splice(0,passwordRange.value).join("");
    
    display.innerHTML = "<p id='display-password'></p>\
                         <i class='fa-solid fa-copy'></i>";

    const displayPassword = document.getElementById("display-password");

    /* document.querySelector(".fa-copy").onclick = ()=>{
        
    } */

    displayPassword.textContent = gotIt;

}

function generatePassword(){
    if(includesmaLetter.checked && passwordRange.value !== "" ||includeNumbers.checked && passwordRange.value !== "" || includeCapitaLetter.checked && passwordRange.value !== "" || includeSymbol.checked && passwordRange.value !== ""){
        tickOptions()
    }else{
        return
    }
}

btn.onclick = generatePassword