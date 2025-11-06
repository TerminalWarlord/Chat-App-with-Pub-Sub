import { WebSocketServer } from 'ws';
import dotenv from 'dotenv';
import { PubSubManager } from './utils/pubsub.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const ws = new WebSocketServer({
    port: PORT
});
const pub = PubSubManager.getInstance();

ws.on('connection', async (socket, req) => {

    socket.on('message', async (data) => {
        const msg = data.toString();
        const {message, roomId, operationType} = JSON.parse(msg);
        if(!roomId || !operationType) return;
        if(operationType==="join"){
            await pub.subscribe(roomId, socket);
        }
        else if(operationType==="message"){
            await pub.publish(roomId, message);
        }
    });

    socket.on("close", () => {
        console.log("disconnecting")
    })
});