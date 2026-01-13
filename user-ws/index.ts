import { WebSocketServer, WebSocket as WebSocketWsType } from "ws";
const RELAYER_URL = "ws://localhost:8085";

const wss = new WebSocketServer({ port: 8080 });

const relayer = new WebSocket(RELAYER_URL);

interface Room {
  sockets: WebSocketWsType[];
}

const rooms: Record<string, Room> = {};

relayer.onmessage = ({ data }) => {
  const parsedData = JSON.parse(data);

  if (parsedData.type == "chat") {
    const room = parsedData.room;
    rooms[room]?.sockets.map((socket) => socket.send(parsedData.message));
  }
}; 

wss.on("connection", (ws) => {
  ws.on("message", (message: string) => {
    const parsedData = JSON.parse(message);

    if (parsedData.type == "join-room") {
      const room = parsedData.room;
      if (!rooms[room]) {
        rooms[room] = { sockets: [] };
      }
      rooms[room].sockets.push(ws);
    }

    if (parsedData.type == "chat") {
      relayer.send(message);
    }
  });

  ws.send("send something");
});
