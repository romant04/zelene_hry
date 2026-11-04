import { Server } from "socket.io";
import { getClientIds } from "./getClient";
import { notifyUser } from "../namespaces/notification";
import { Notification } from "../types/notificationMessage";

// Emits to the user's sockets in the namespace (limited to `room` when given, so a socket
// open for a different chat doesn't swallow the event). Falls back to a notification otherwise.
export async function deliverToUser(
  io: Server,
  namespace: string,
  userId: number,
  event: string,
  payload: any,
  createNotification?: () => Promise<Notification>,
  room?: string,
) {
  const socketIds = await getClientIds(io, namespace, userId, room);

  if (socketIds.length > 0) {
    io.of(namespace).to(socketIds).emit(event, payload);
    return;
  }

  if (createNotification) {
    await notifyUser(io, await createNotification());
  }
}
