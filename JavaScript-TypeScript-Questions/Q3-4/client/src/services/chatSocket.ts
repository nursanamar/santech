import type { Chat } from "@/types/chat";

export class ChatSocket {
    private client: WebSocket;

    constructor(wsUrl: string) {
        this.client = new WebSocket(wsUrl);
    }

    public sendMessage(userId: number,message: string) {
        const messageData: Omit<Chat, 'id'> = {
            senderId: userId,
            text: message
        };
        this.client.send(JSON.stringify(messageData));
    }

    public onNewMessage(callback: (message: Chat) => void) {
        this.client.onmessage = (event) => {
            const message: Chat = JSON.parse(event.data);
            callback(message);
        };
    }
}

export const createChatSocket = () => {
    const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:3000/ws';
    return new ChatSocket(wsUrl);
}