import { useEffect, useState } from "react";
import { ref, onValue, push, set } from "firebase/database";
import { database } from "../lib/firebase";
import type { IUser } from "../interfaces/IUser";
import {
  Box,
  Paper,
  Typography,
  TextField,
  IconButton,
  Stack,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

type ChatBoxProps = {
  driver: IUser;
  passengerId: string;
  onClose: () => void;
};

const ChatBox = ({ driver, passengerId, onClose }: ChatBoxProps) => {
  const [messages, setMessages] = useState<
    [{ msg: string; senderId: string; text: string }]
  >([{ msg: "", senderId: "", text: "" }]);
  const [input, setInput] = useState("");
  const [chatId, setChatId] = useState<string>("");

  // Buscar o crear chatId
  useEffect(() => {
    const chatsRef = ref(database, "chats");
    onValue(chatsRef, (snapshot) => {
      const data = snapshot.val();
      let foundChatId = "";
      if (data) {
        for (const key in data) {
          const chat = data[key];
          if (
            chat.driverId === driver.user_id &&
            chat.passengerId === passengerId
          ) {
            foundChatId = chat.chatId;
            break;
          }
        }
      }
      if (!foundChatId) {
        // Crear nuevo chat
        const newChatRef = push(chatsRef);
        const newChatId = newChatRef.key || "";
        set(newChatRef, {
          chatId: newChatId,
          driverId: driver.user_id,
          passengerId,
          passengerName: "Pasajero",
        });
        setChatId(newChatId);
      } else {
        setChatId(foundChatId);
      }
    });
  }, [driver.user_id, passengerId]);

  // Suscribirse a mensajes
  useEffect(() => {
    if (!chatId) return;
    const messagesRef = ref(database, `chats/${chatId}/messages`);
    const unsubscribe = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      setMessages(data ? Object.values(data) : []);
    });
    return () => unsubscribe();
  }, [chatId]);

  const handleSend = () => {
    if (input.trim() === "" || !chatId) return;
    const messagesRef = ref(database, `chats/${chatId}/messages`);
    push(messagesRef, {
      senderId: passengerId,
      text: input,
      timestamp: Date.now(),
    });
    setInput("");
  };

  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 24,
        right: 24,
        width: 340,
        maxWidth: "90vw",
        zIndex: 1300,
      }}
    >
      <Paper elevation={8} sx={{ borderRadius: 3, overflow: "hidden" }}>
        <Box
          sx={{
            bgcolor: "primary.main",
            color: "white",
            px: 2,
            py: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography fontWeight={700}>
            Chat con {driver.name ?? "Conductor"}
          </Typography>
          <IconButton color="inherit" size="small" onClick={onClose}>
            ×
          </IconButton>
        </Box>
        <Box
          sx={{
            height: 260,
            overflowY: "auto",
            px: 2,
            py: 1,
            bgcolor: "#f7f7fa",
          }}
        >
          <Stack spacing={1}>
            {messages.length === 0 && (
              <Typography color="text.secondary" fontSize={14}>
                No hay mensajes aún.
              </Typography>
            )}
            {messages.map((msg, idx) => {
              const isMe = msg.senderId === passengerId;
              return (
                <Box
                  key={idx}
                  sx={{
                    display: "flex",
                    justifyContent: isMe ? "flex-end" : "flex-start",
                  }}
                >
                  <Box
                    sx={{
                      bgcolor: isMe ? "#7C4DFF" : "#00E5FF",
                      color: "white",
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 2,
                      maxWidth: 220,
                      fontSize: 15,
                    }}
                  >
                    {msg.text}
                  </Box>
                </Box>
              );
            })}
          </Stack>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            py: 1,
            borderTop: "1px solid #eee",
          }}
        >
          <TextField
            size="small"
            placeholder="Escribe un mensaje..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            sx={{ flex: 1, mr: 1 }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
          />
          <IconButton color="primary" onClick={handleSend}>
            <SendIcon />
          </IconButton>
        </Box>
      </Paper>
    </Box>
  );
};

export default ChatBox;
