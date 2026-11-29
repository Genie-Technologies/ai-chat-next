import { Fragment } from "react";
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

export default function MessageList({ messages }: { messages: ChatMessage[] }) {
  let lastDay = "";

  return (
    <div className={styles.messages}>
      {messages.map(({ id, text, mine, createdAt }) => {
        const date = createdAt ? new Date(createdAt) : null;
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
    </div>
  );
}
