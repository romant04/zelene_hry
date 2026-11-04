import { Server } from "socket.io";

export async function getClientId(io: Server, namespace: string, userId: number): Promise<string | null> {
    const sockets = await io.of(namespace).fetchSockets();
    return sockets.find(socket => socket.data.userId === userId)?.id || null;
}

// All sockets of the user (multiple tabs/devices), optionally limited to a room
export async function getClientIds(io: Server, namespace: string, userId: number, room?: string): Promise<string[]> {
    const ns = io.of(namespace);
    const sockets = await (room ? ns.in(room) : ns).fetchSockets();
    return sockets.filter(socket => socket.data.userId === userId).map(socket => socket.id);
}
