/* const number = 100;

if (number > 9 && number < 100) {
    console.log("Angka adalah puluhan");
} else if (number < 10) {
    console.log("Angka adalah satuan");
} else if (number >= 1000){
    console.log ("Angka adalah ribuan");
} else if (number >= 100 && number < 1000){
    console.log ("Angka adalah ratusan");
}

*/

/*const number = 1000;

if (number < 10){
    console.log ("Angka adalah satuan");
} else if ( number < 100){
    console.log ("Angka adalah puluhan");
} else if ( number < 1000){
    console.log ("Angka adalah ratusan");
} else if ( number >= 1000){
    console.log ("Angka adalah ribuan");
}
    */

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function cekAngka(number) {
    if (number > 0 && number < 10) {
        console.log(number + " = " + "Angka adalah satuan");
    } else if (number === 0) {
        console.log(number + " = " + "Angka adalah nol");
    } else if (number < 0) {
        console.log(number + " = " + "Angka adalah negatif");
    } else if (number >= 10 && number < 100) {
        console.log(number + " = " + "Angka adalah puluhan");
    } else if (number >= 100 && number < 1000) {
        console.log(number + " = " + "Angka adalah ratusan");
    } else {
        console.log(number + " = " + "Angka adalah ribuan");
    }
}


function askNumber() {
    rl.question("Masukan Angka: ", function (input) {
        const number = Number(input);

        if (input === "exit") {
            console.log("Proggram Selesai");
            rl.close();
            return;
        }

        if (isNaN(number)) {
            console.log("Input bukan angka. Ulangi, masukkan angka yang benar.");
            askNumber();
            return;
        }

        cekAngka(number);
        askNumber();
    });
}

askNumber();