import { useEffect, useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { Chat } from "./Chat";
import ChatList from "./ChatList";
import AIChat from "./AIChat";
import ThreadSelect from "./ThreadSelect";

import styles from "../../styles/ChatUI.module.scss";
import { User } from "../../services/UserService/User.service";
import ThreadService, {
  Threads,
} from "../../services/ThreadService/Threads.service";

import {
  ReceivedMessageData,
  grabSubsetOfMessage,
} from "../utils";

const threadService = new ThreadService();

// The chat surface is always light, independent of the app-wide dark theme.
const chatTheme = createTheme({
  palette: { mode: "light" },
  typography: { fontFamily: '"Inter", sans-serif' },
});

export default function ChatCard({
  user,
  threads,
  socket,
}: {
  user: User;
  accessToken: string;
  threads: Threads[];
  socket: any;
}) {
  const [chatOpen, setChatOpen] = useState(false);
  const [connectedWS, setConnectedWS] = useState<any>(null);
  const [_threads, setThreads] = useState<Threads[]>(
    threads && threads.length > 0 ? threads : []
  );
  const [currentThread, setCurrentThread] = useState<Threads | null>(null);

  useEffect(() => {
    function onConnect() {
      setConnectedWS(true);
    }

    function onDisconnect() {
      setConnectedWS(false);
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    // How to handle interrupted connections: https://socket.io/how-to/use-with-react#temporary-disconnections
    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, [socket]);

  // Listen for new messages
  useEffect(() => {
    if (!connectedWS) return;
    function onReceivedMessage(messageData: ReceivedMessageData) {
      const { threadId, newMessage, participants } = messageData;
      if (threadId) {
        // Check if the thread already exists
        const threadExists = _threads.find((thread) => {
          return thread.id === threadId;
        });

        if (threadExists) {
          setThreads((prevThreads) => {
            return prevThreads.map((thread) => {
              if (thread.id === messageData.threadId) {
                const updatedThread = { ...thread };
                updatedThread.lastMessage = grabSubsetOfMessage(
                  newMessage.message
                );
                return updatedThread;
              }
              return thread;
            });
          });
        } else {
          // TODO: This is for creating new threads which we don't have yet.
          // const newThread = {
          //   createdAt: newMessage.createdAt,
          //   isActive: true,
          //   lastMessage: grabSubsetOfMessage(newMessage.message),
          //   // messages: [newMessage],
          //   participants: participants,
          //   userId: newMessage.senderId,
          //   threadName: messageData.threadName,
          //   id: messageData.threadId
          // };
          // setThreads([..._threads, newThread])
        }
      }
    }

    socket.on(`received_message`, onReceivedMessage);

    return () => {
      socket.off(`received_message`, onReceivedMessage);
    };
  }, [connectedWS, socket, _threads, user.id]);

  useEffect(() => {
    if (connectedWS && currentThread?.id) {
      socket.emit("join", {
        room: currentThread.id,
      });
    }
  }, [connectedWS, socket, currentThread?.id]);

  // join home to show user is online in the home page
  useEffect(() => {
    if (connectedWS && user.id) {
      socket.emit("join_home", {
        user_id: user.id,
      });
    }
  }, [connectedWS, socket, user.id]);

  const handleSendMessage = (message: string, participantUserIds: string[]) => {
    if (connectedWS && currentThread) {
      socket.emit(`incoming_message`, {
        message,
        sender_id: user.id,
        receiver_id: "",
        participants: participantUserIds,
        thread_id: currentThread.id,
        thread_name: currentThread.threadName,
        timestamp: new Date().toISOString(),
        user_id: user.id,
      });

      // Set last message of thread
      const newThreads = _threads.map((thread) => {
        if (thread.id === currentThread.id) {
          const newDate = new Date().toISOString();

          thread.lastMessage = message;
        }
        return thread;
      });

      setThreads(newThreads);
    }
  };

  const onSetCurrentThread = async (threadId: string | null) => {
    if (!threadId) {
      setCurrentThread(null);
      return;
    }

    // fetch messages for threadId
    const res = await threadService.getThread(threadId, user.id);

    if (!res) {
      return;
    }

    setThreads((prevThreads) => {
      if (prevThreads.find((thread) => thread.id === threadId)) {
        return prevThreads.map((thread) => {
          if (thread.id === threadId) {
            res.isActive = true;
            return res;
          }
          return thread;
        });
      } else {
        return [...prevThreads, res];
      }
    });
    setCurrentThread(res);
  };

  return (
    <ThemeProvider theme={chatTheme}>
      <div className={styles.root} data-chat-open={chatOpen}>
        <ChatList
          threads={_threads}
          user={user}
          setCurrentThread={onSetCurrentThread}
          setThreads={setThreads}
          onOpen={() => setChatOpen(true)}
        />
        <main className={styles.panel}>
          {currentThread ? (
            <Chat
              user={user}
              handleSendMessage={handleSendMessage}
              currentThread={currentThread}
              setThreads={setThreads}
              socket={socket}
              setCurrentThread={setCurrentThread}
              onBack={() => setChatOpen(false)}
            />
          ) : (
            <AIChat
              onBack={() => setChatOpen(false)}
              ThreadSelect={({ selectedThread, setThreadId }: any) => (
                <ThreadSelect
                  threads={threads}
                  selectedThread={selectedThread}
                  setThreadId={setThreadId}
                />
              )}
            />
          )}
        </main>
      </div>
    </ThemeProvider>
  );
}
