const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", 
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
    "~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];


function generatePassword(length) {
    let password1 = "";
    let password2 = "";

    for(let i = 0; i < length; i++) {
        let randomIndex1 = getRandomNumber(characters.length - 1);
        let randomIndex2 = getRandomNumber(characters.length - 1);

        password1 += characters[randomIndex1];
        password2 += characters[randomIndex2];
    }

    document.getElementById("pass-el1").textContent = password1;
    document.getElementById("pass-el2").textContent = password2;
}


/*
Returns a random number between 0 and cap (inclusive)
*/
function getRandomNumber(cap) {
    return Math.floor(Math.random() * (cap + 1));
}
