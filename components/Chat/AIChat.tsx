import { useState } from "react";
import Avatar from "@mui/material/Avatar";
import { useChat } from "ai/react";

import ChatHeader from "./ChatHeader";
import Composer from "./Composer";
import MessageList from "./MessageList";
import ThreadSelect from "./ThreadSelect";
import { Threads } from "../../services/ThreadService/Threads.service";

type Props = {
  threads: Threads[];
  onBack: () => void;
};

export function AIChat({ threads, onBack }: Props) {
  const [selectedThreadId, setThreadId] = useState("");
  const { messages, append, isLoading } = useChat({
    api: `${process.env.NEXT_PUBLIC_API_URL}/ai/chat`,
    body: {
      threadId: selectedThreadId ? selectedThreadId : null,
    },
  });

  return (
    <>
      <ChatHeader onBack={onBack}>
        <Avatar alt="responAI" />
        <ThreadSelect threads={threads} selectedThread={selectedThreadId} setThreadId={setThreadId} />
      </ChatHeader>
      <MessageList
        messages={messages.map(({ id, content, role, createdAt }) => ({
          id,
          text: content,
          mine: role !== "assistant",
          createdAt,
        }))}
      />
      <Composer onSend={(content) => append({ role: "user", content })} loading={isLoading} />
    </>
  );
}

export default AIChat;
