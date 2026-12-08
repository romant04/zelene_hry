import { Server, Socket } from "socket.io";
import { Message } from "../types/message";
import { getClientId } from "../utils/getClient";
import { User } from "../types/user";
import { Chatroom } from "../types/chat";
import { createNotification } from "./notification";
import { deliverToUser } from "../utils/deliverToUser";

// Members per chatroom (key = chatId). Must be per room, otherwise every message
// would be delivered/notified to everyone who ever opened any chatroom.
const membersByChat = new Map<number, Map<number, User>>();
const NAMESPACE = "/chatroom";
export function setupChatroomNamespace(io: Server) {
  const chatroomNamespace = io.of("/chatroom");

  chatroomNamespace.on("connection", (socket: Socket) => {
    const user: User = socket.handshake.auth?.user;
    const chatId = socket.handshake.auth?.chatId;
    const usr: User[] = socket.handshake.auth?.users;

    if (!user || !chatId) {
      console.log("Missing userId or chatId, disconnecting...");
      socket.disconnect();
      return;
    }

    if (usr) {
      // Replace on every join, because the list of members can change in the meantime
      membersByChat.set(chatId, new Map(usr.map((u: User) => [u.id, u])));
    }

    socket.data.userId = user.id;

    // Generate a unique room name based on sorted user IDs
    const roomId = "chatroom_" + chatId;
    socket.join(roomId);

    // Handle messages within the room
    socket.on(
      "sendMessage",
      async (data: { message: Message; room: Chatroom }) => {
        const userSocketId = await getClientId(io, NAMESPACE, user.id);

        if (!userSocketId) {
          console.log(
            `No socket ID found for user ${user.id}, cannot send message.`,
          );
          return;
        }

        // We notify the sender everytime
        chatroomNamespace.to(userSocketId).emit("receiveMessage", data);

        const members = membersByChat.get(chatId) ?? new Map<number, User>();
        for (const [id, _] of members) {
          if (id === user.id) {
            continue; // Skip the sender
          }

          // We need to handle this one by one, because we don't know which user is online - might be worth it to create 2 maps (online and offline),
          // managing 2 maps could be more demanding than just iterating through all users though
          await deliverToUser(io, NAMESPACE, id, "receiveMessage", data, () =>
            createNotification(
              id,
              `/chat/rooms`,
              "CHAT_ROOMS",
              "system.newChatroomMessage",
              {
                room: data.room.name,
                username: data.message.sender.username,
              },
            ),
            roomId,
          );
        }
      },
    );

    socket.on("messageDeleted", (data: { messageId: number }) => {
      chatroomNamespace.to(roomId).emit("messageDeleted", data);
    });
  });

  console.log("Chat namespace initialized.");
}
