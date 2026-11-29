import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBackIosNew";
import styles from "../../styles/ChatUI.module.scss";

type Props = {
  onBack: () => void;
  children: React.ReactNode;
};

export default function ChatHeader({ onBack, children }: Props) {
  return (
    <header className={styles.header}>
      <IconButton className={styles.backButton} sx={{ color: "inherit" }} size="small" aria-label="Back" onClick={onBack}>
        <ArrowBackIcon fontSize="small" />
      </IconButton>
      {children}
    </header>
  );
}
