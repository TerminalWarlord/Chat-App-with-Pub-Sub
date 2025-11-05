import { WebSocketServer } from 'ws';
import { createClient } from 'redis';
import dotenv from 'dotenv';

dotenv.config();

const ws = new WebSocketServer({
    port: 3000
});

const redisClient = createClient({
    url: process.env.REDIS_URL || "",
})
await redisClient.connect();

ws.on('connection', async (socket, req) => {
    socket.on('message', async (data) => {
        const msg = data.toString();
        await redisClient.lPush("test", msg);
        console.log(msg);
    });

    socket.on("close", () => {
        console.log("disconnecting")
    })
});