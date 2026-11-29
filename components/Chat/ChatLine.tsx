import styles from "../../styles/ChatUI.module.scss";

export type Props = {
  who: "me" | "other";
  message: string;
};

export function ChatLine({ who, message }: Props) {
  if (!message) return null;

  return (
    <div className={`${styles.bubble} ${who === "me" ? styles.me : styles.them}`}>
      {message}
    </div>
  );
}
