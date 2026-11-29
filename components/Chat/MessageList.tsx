import { Fragment, useEffect, useRef } from "react";
import styles from "../../styles/ChatUI.module.scss";
import { ChatLine } from "./ChatLine";

export type ChatMessage = {
  id: string;
  text: string;
  mine: boolean;
  createdAt?: string | Date;
};

const dividerLabel = (date: Date) =>
  date.toLocaleString("en-US", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

const validDate = (value?: string | Date) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

export default function MessageList({ messages }: { messages: ChatMessage[] }) {
  const bottomRef = useRef<HTMLDivElement>(null);
  let lastDay = "";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  return (
    <div className={styles.messages}>
      {messages.map(({ id, text, mine, createdAt }) => {
        const date = validDate(createdAt);
        const day = date?.toDateString() ?? lastDay;
        const showDivider = date !== null && day !== lastDay;
        lastDay = day;

        return (
          <Fragment key={id}>
            {showDivider && date && <span className={styles.divider}>{dividerLabel(date)}</span>}
            <ChatLine who={mine ? "me" : "other"} message={text} />
          </Fragment>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}
