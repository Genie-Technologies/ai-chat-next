import { useState } from "react";
import Avatar from "@mui/material/Avatar";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import PushPinIcon from "@mui/icons-material/PushPinRounded";
import IconButton from "@mui/material/IconButton";

import styles from "../../styles/ChatUI.module.scss";
import ThreadService, { Threads } from "../../services/ThreadService/Threads.service";
import { User } from "../../services/UserService/User.service";
import { stringAvatar } from "../utils";
import DeleteModal from "./DeleteChat";

const threadService = new ThreadService();

type Props = {
  threads: Threads[];
  user: User;
  setCurrentThread: (threadId: string | null) => void;
  setThreads: React.Dispatch<React.SetStateAction<Threads[]>>;
  onOpen: () => void;
};

export default function ChatsList({ threads, user, setCurrentThread, setThreads, onOpen }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [newChatLoading, setNewChatLoading] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const select = (id: string | null) => {
    setSelectedId(id);
    setCurrentThread(id);
    onOpen();
  };

  const handleCreateNewChat = async () => {
    setNewChatLoading(true);
    const newThread = await threadService.createThread({
      createdAt: new Date().toISOString(),
      isActive: false,
      userId: user.id,
    });

    if (newThread) setThreads((prev) => [...prev, newThread]);
    setNewChatLoading(false);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleteLoading(true);
    try {
      if (await threadService.deleteThread(deleteId)) {
        setThreads((prev) => prev.filter((thread) => thread.id !== deleteId));
        if (selectedId === deleteId) {
          setSelectedId(null);
          setCurrentThread(null);
        }
      }
      setDeleteId(null);
    } catch (e) {
      console.error("Error deleting chat", e);
    } finally {
      setDeleteLoading(false);
    }
  };

  const rowClass = (active: boolean) => `${styles.row} ${active ? styles.active : ""}`;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <span>Inbox</span>
        <IconButton
          size="small"
          sx={{ color: "inherit" }}
          aria-label="New chat"
          onClick={handleCreateNewChat}
          disabled={newChatLoading}
        >
          <AddIcon />
        </IconButton>
      </div>

      <div className={styles.rows}>
        <div role="button" tabIndex={0} className={rowClass(selectedId === null)} onClick={() => select(null)}>
          <Avatar sx={{ bgcolor: "primary.main" }}>
            <PushPinIcon />
          </Avatar>
          <div className={styles.rowText}>
            <strong>Talk to ResponAi</strong>
          </div>
        </div>

        {threads.map((thread) => {
          const name = thread.threadName || "New Chat";
          return (
            <div
              key={thread.id}
              role="button"
              tabIndex={0}
              className={rowClass(selectedId === thread.id)}
              onClick={() => select(thread.id)}
            >
              <Avatar alt={name} {...stringAvatar(name)} />
              <div className={styles.rowText}>
                <strong>{name}</strong>
                <small>{thread.lastMessage || "No messages"}</small>
              </div>
              <DeleteIcon
                fontSize="small"
                className={styles.rowAction}
                onClick={(e) => {
                  e.stopPropagation();
                  setDeleteId(thread.id);
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Auth0 API route, not a Next page: a client-side <Link> navigation would 500 */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/api/auth/logout" className={styles.logout}>
        Logout
      </a>
      <DeleteModal
        open={deleteId !== null}
        onClose={() => setDeleteId(null)}
        handleDelete={handleDelete}
        deleteLoading={deleteLoading}
      />
    </aside>
  );
}
