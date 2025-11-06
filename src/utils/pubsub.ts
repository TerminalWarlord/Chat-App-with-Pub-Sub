import { createClient, type RedisClientType } from "redis";
import WebSocket from "ws";


const REDIS_URL = process.env.REDIS_URL || "redis://127.0.0.1:6379";

export class PubSubManager {
    private static instance: PubSubManager;
    private subscriberClient: RedisClientType;
    private publisherClient: RedisClientType;
    private subscribers: Map<string, Set<WebSocket>> = new Map();
    private constructor() {
        this.subscriberClient = createClient({ url: REDIS_URL });
        this.publisherClient = createClient({ url: REDIS_URL });
        this.subscriberClient.connect();
        this.publisherClient.connect();
    }

    static getInstance(): PubSubManager {
        if (!this.instance) {
            this.instance = new PubSubManager();
        }
        return this.instance;
    }

    async subscribe(roomId: string, ws: WebSocket) {
        if (!this.subscribers.has(roomId)) {
            this.subscribers.set(roomId, new Set<WebSocket>());
            await this.subscriberClient.subscribe(roomId, (message) => {
                this.sendMessage(roomId, message);
            })
        }
        this.subscribers.get(roomId)?.add(ws);
    }

    async unsubscribe(roomId: string, ws: WebSocket) {
        this.subscribers.get(roomId)?.delete(ws);
        if (this.subscribers.get(roomId)?.size === 0) {
            await this.subscriberClient.unsubscribe(roomId);
            this.subscribers.delete(roomId);
        }
    }

    async publish(roomId: string, message: string) {
        await this.publisherClient.publish(roomId, message);
    }

    sendMessage(roomId: string, message: string) {
        this.subscribers.get(roomId)?.forEach(ws => {
            if (ws.readyState === ws.OPEN) {
                ws.emit(message);
            }
        })
    }
};