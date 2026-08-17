import express, { type Express, type Request, type Response } from 'express';
import { WebSocketServer } from 'ws'
import { createServer } from 'http';
import { users } from './src/consts/users.ts';
import cors from 'cors';
import type { Chat } from './src/types/index.ts';
import { v4 as uuidv4 } from 'uuid';

const app: Express = express();
const server = createServer(app);
const wss = new WebSocketServer({ noServer: true });

app.use(cors());

app.get('/', (req: Request, res: Response) => {
  res.send({ message: 'Hello World!' });
});

app.get('/users', (req: Request, res: Response) => {
  res.send({ users: users });
});


wss.on('connection', (ws) => {
  console.log('Client connected');

  ws.on('message', (message) => {
    console.log(`Received message: ${message}`);
    const parsedMessage = JSON.parse(message.toString());
    
    const newMessage: Chat = {
      id: uuidv4(),
      text: parsedMessage.text,
      senderId: parsedMessage.senderId
    }
    wss.clients.forEach((client) => {
      if (client.readyState === client.OPEN) {
        client.send(JSON.stringify(newMessage));
      }
    });
  })
})


server.on('upgrade', (request, socket, head) => {
  const { pathname } = new URL(request.url || '', `http://${request.headers.host}`);

  if (pathname === '/ws') {
    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit('connection', ws, request);
    });
  } else {
    socket.destroy();
  }
});

server.listen(3001, () => {
  console.log('Server is running on port 3001');
});