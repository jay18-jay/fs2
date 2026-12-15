const fs = require("fs");

// Read a file
function readFile(filePath) {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            console.error(err);
        } else {
            console.log("File content:\n", data);
        }
    });
}

// Write to a file
function writeFile(filePath, content) {
    fs.writeFile(filePath, content, (err) => {
        if (err) {
            console.error(err);
        } else {
            console.log("File written successfully");
        }
    });
}

// Append to a file
function appendToFile(filePath, content) {
    fs.appendFile(filePath, content, (err) => {
        if (err) {
            console.error(err);
        } else {
            console.log("Content appended successfully");
        }
    });
}

// Export functions
module.exports = {
    readFile,
    writeFile,
    appendToFile
};




/*
const fileOps = require("./fileOperations");

const filePath = "sample.txt";

// Write
fileOps.writeFile(filePath, "Hello!\n");

// Append
fileOps.appendToFile(filePath, "Welcome to Node.js custom modules.\n");

// Read
fileOps.readFile(filePath);


*/