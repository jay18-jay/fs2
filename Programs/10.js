const EventEmitter = require("events");

const myEmitter = new EventEmitter();

function myEventHandler() {
    console.log("Event has been triggered!");
}

myEmitter.on("myEvent", myEventHandler);

console.log("Emitting event first time:");
myEmitter.emit("myEvent");

myEmitter.removeListener("myEvent", myEventHandler);

console.log("Emitting event after removing listener:");
myEmitter.emit("myEvent");