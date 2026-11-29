import { FormEvent, KeyboardEvent, useState } from "react";
import SendIcon from "@mui/icons-material/Send";
import styles from "../../styles/ChatUI.module.scss";

type Props = {
  onSend: (text: string) => void;
  loading?: boolean;
};

export default function Composer({ onSend, loading = false }: Props) {
  const [text, setText] = useState("");

  const send = () => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    onSend(trimmed);
    setText("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    send();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <form className={styles.composer} onSubmit={handleSubmit}>
      <textarea
        rows={1}
        value={text}
        placeholder="Type a message"
        aria-label="Type a message"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button type="submit" aria-label="Send" disabled={loading || !text.trim()}>
        <SendIcon fontSize="small" />
      </button>
    </form>
  );
}
