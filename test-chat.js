
const { io } = require("socket.io-client");
const readline = require("readline");

const SERVER_URL = "http://localhost:5000";
const ROOM_ID = "secureconnect-room-1";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Paste your JWT login token: ", (token) => {
  if (!token.trim()) {
    console.log("JWT token is required.");
    rl.close();
    return;
  }

  const clientA = io(SERVER_URL, {
    auth: { token: token.trim() }
  });

  const clientB = io(SERVER_URL, {
    auth: { token: token.trim() }
  });

  let joinedCount = 0;
  let messageReceived = false;

  const joinRoom = (client, name) => {
    client.on("connect", () => {
      console.log(`${name} connected:`, client.id);
      client.emit("join-room", ROOM_ID);
    });

    client.on("room-joined", (data) => {
      console.log(`${name} joined:`, data.roomId);
      joinedCount++;

      if (joinedCount === 2) {
        console.log("\nSending authenticated message...\n");

        clientA.emit("send-message", {
          roomId: ROOM_ID,
          sender: "Fake Sender",
          message: "Hello from Secure Connect!"
        });
      }
    });

    client.on("connect_error", (error) => {
      console.log(`${name} authentication/connection error:`, error.message);
    });
  };

  clientB.on("receive-message", (data) => {
    messageReceived = true;

    console.log("Client B received message:");
    console.log(data);

    console.log("\nSECURE CHAT TEST PASSED!");

    clientA.disconnect();
    clientB.disconnect();
    rl.close();
  });

  joinRoom(clientA, "Client A");
  joinRoom(clientB, "Client B");

  setTimeout(() => {
    if (!messageReceived) {
      console.log("Chat test failed or timed out.");

      clientA.disconnect();
      clientB.disconnect();
      rl.close();

      process.exitCode = 1;
    }
  }, 10000);
});
