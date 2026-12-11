
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

// Listen for message events
eventEmitter.on("messageSent", (data) => {
  console.log("New chat message event detected!");
  console.log("Sender:", data.sender);
  console.log("Message:", data.message);
});

// Listen for user registration events
eventEmitter.on("userRegistered", (user) => {
  console.log("New user registered:", user.email);
});

module.exports = eventEmitter;
