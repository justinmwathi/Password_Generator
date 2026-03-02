let characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"]
let firstPasswordInput=document.getElementById("first-password-el");
let secondPasswordInput=document.getElementById("second-password-el");



//PASSWORD GENERATION
let maxLength = 14;
let inputs = 2;

function generatePasswords() {
    let password = "";

    for (let i = 0; i < maxLength; i++) {
        let randomIndexNo = Math.floor(Math.random() * characters.length);
        password += characters[randomIndexNo];
    }

    return password;
}

// Generate two passwords
/*let passwords = [];

for (let i = 0; i < inputs; i++) {
    passwords.push(generatePasswords());
}

console.log(passwords);
*/
function setPasswords() {
    firstPasswordInput.value = generatePasswords();
    secondPasswordInput.value = generatePasswords();
}