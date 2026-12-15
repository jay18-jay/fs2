const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter some text to save to file: ', (input) => {

    fs.writeFile('output.txt', input, (err) => {

        if (err) {
            console.error('Error writing to file:', err);
        } else {
            console.log('Data successfully written to output.txt');
        }

        rl.close();
    });

});