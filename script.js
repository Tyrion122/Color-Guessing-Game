let redb = document.getElementById("redb");
let greenb = document.getElementById("greenb");
let blueb = document.getElementById("blueb");
let code = document.getElementById("code");

function regenerate(){
    code.textContent = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    let num= Math.floor(Math.random() * 3);

    switch(num){
        case 0 :
            redb.style.backgroundColor= code.textContent;
            greenb.style.backgroundColor= "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
            blueb.style.backgroundColor= "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
            break;
        case 1 :
            redb.style.backgroundColor= "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
            greenb.style.backgroundColor= code.textContent;
            blueb.style.backgroundColor= "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
            break;
        case 2 :
            redb.style.backgroundColor= "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
            greenb.style.backgroundColor= "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
            blueb.style.backgroundColor= code.textContent;
            break;
        default:
            alert("Oops, something went wrong. We regenerated the colors once more");
            regenerate();
            break;
    }
}

function generate(color){
    let colorHex = '#' + color.style.backgroundColor.match(/\d+/g).map(x => (+x).toString(16).padStart(2, '0')).join('');
    console.log(colorHex);
    console.log(code.textContent);
    if (code.textContent == colorHex){
        alert("Thats right");
        regenerate();
    }else{alert ("Try one more time")}
}


window.onload = ( () =>{
    code.textContent= "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    redb.style.backgroundColor= code.textContent;
    greenb.style.backgroundColor= code.textContent;
    blueb.style.backgroundColor= code.textContent;
});