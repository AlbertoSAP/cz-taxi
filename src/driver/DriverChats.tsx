import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "../lib/firebase";
import ChatBox from "../passanger/ChatBox";
import type { IUser } from "../interfaces/IUser";

interface ChatMessage {
  senderId: string;
  text: string;
  timestamp: number;
}

interface Chat {
  chatId: string;
  passengerId: string;
  driverId: string;
  passengerName: string;
  messages: ChatMessage[];
}

interface DriverChatsProps {
  driverId: string;
}

const DriverChats = ({ driverId }: DriverChatsProps) => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [openChats, setOpenChats] = useState<{ [chatId: string]: boolean }>({});

  useEffect(() => {
    const chatsRef = ref(database, "chats");
    const unsubscribe = onValue(chatsRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        setChats([]);
        return;
      }
      const chatList: Chat[] = Object.values(data)
        .filter((chat: Chat) => chat.driverId === driverId)
        .map((chat: Chat) => ({
          chatId: chat.chatId,
          passengerId: chat.passengerId,
          driverId: chat.driverId,
          passengerName: chat.passengerName || "Pasajero",
          messages: chat.messages ? Object.values(chat.messages) : [],
        }));
      setChats(chatList);
    });
    return () => unsubscribe();
  }, [driverId]);

  // Abrir chat automáticamente si hay mensajes nuevos
  useEffect(() => {
    chats.forEach((chat) => {
      if (chat.messages.length > 0 && !openChats[chat.chatId]) {
        setOpenChats((prev) => ({ ...prev, [chat.chatId]: true }));
      }
    });
  }, [chats, openChats]);

  return (
    <>
      {chats.map(
        (chat) =>
          openChats[chat.chatId] && (
            <ChatBox
              key={chat.chatId}
              driver={{ user_id: driverId, name: "Conductor" }}
              passengerId={chat.passengerId}
              onClose={() =>
                setOpenChats((prev) => ({ ...prev, [chat.chatId]: false }))
              }
            />
          ),
      )}
    </>
  );
};

export default DriverChats;
