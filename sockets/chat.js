
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const eventEmitter = require("../utils/eventEmitter");

const initializeChat = (io) => {
  // Authenticate every Socket.IO connection using JWT
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;

      if (!token) {
        return next(new Error("Authentication required. No token provided."));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user = await User.findById(decoded.id).select("-password");

      if (!user) {
        return next(new Error("User not found."));
      }

      // Attach authenticated user to socket
      socket.user = user;

      next();
    } catch (error) {
      next(new Error("Invalid or expired token."));
    }
  });

  io.on("connection", (socket) => {
    console.log("Authenticated user connected:", socket.user.name);

    socket.on("join-room", (roomId) => {
      if (!roomId || typeof roomId !== "string") return;

      socket.join(roomId);

      console.log(`${socket.user.name} joined room: ${roomId}`);

      socket.emit("room-joined", {
        message: `Successfully joined room ${roomId}`,
        roomId
      });
    });

    socket.on("send-message", (data) => {
      if (
        !data ||
        typeof data.roomId !== "string" ||
        !data.roomId ||
        typeof data.message !== "string" ||
        !data.message.trim()
      ) {
        return;
      }

      // Ensure the sender has joined this room
      if (!socket.rooms.has(data.roomId)) {
        return;
      }

      const messageData = {
        sender: socket.user.name,
        message: data.message.trim(),
        roomId: data.roomId,
        timestamp: new Date()
      };

      io.to(data.roomId).emit("receive-message", messageData);

      // Trigger event-driven functionality
      eventEmitter.emit("messageSent", messageData);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.user.name);
    });
  });
};

module.exports = initializeChat;
