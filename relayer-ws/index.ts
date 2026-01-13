import WebSocket, { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8085 });

const server: WebSocket[] = [];

wss.on("connection", (ws) => {
  ws.on("error", (error) => {
    console.error("WebSocket error:", error);
  });

  server.push(ws);

  ws.on("message", (message: string) => {
    server.map((socket) => socket.send(message));
  });    

  ws.send("send something");
});
