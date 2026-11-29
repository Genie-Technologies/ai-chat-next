import { useState } from "react";
import Avatar from "@mui/material/Avatar";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import PushPinIcon from "@mui/icons-material/PushPinRounded";
import LogoutRounded from "@mui/icons-material/LogoutRounded";
import MenuIcon from "@mui/icons-material/Menu";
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
  const [collapsed, setCollapsed] = useState(false);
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
    try {
      const newThread = await threadService.createThread({
        createdAt: new Date().toISOString(),
        isActive: false,
        userId: user.id,
      });
      if (newThread) setThreads((prev) => [...prev, newThread]);
    } finally {
      setNewChatLoading(false);
    }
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
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`}>
      <div className={styles.sidebarHeader}>
        <IconButton
          size="small"
          className={styles.menuButton}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          onClick={() => setCollapsed((isCollapsed) => !isCollapsed)}
        >
          <MenuIcon />
        </IconButton>
        <span>Inbox</span>
        <IconButton
          size="small"
          aria-label="New chat"
          onClick={handleCreateNewChat}
          disabled={newChatLoading}
        >
          <AddIcon />
        </IconButton>
      </div>

      <div className={styles.rows}>
        <div className={rowClass(selectedId === null)}>
          <button type="button" className={styles.rowMain} title="Talk to ResponAi" onClick={() => select(null)}>
            <Avatar sx={{ bgcolor: "primary.main" }}>
              <PushPinIcon />
            </Avatar>
            <span className={styles.rowText}>
              <strong>Talk to ResponAi</strong>
            </span>
          </button>
        </div>

        {threads.map((thread) => {
          const name = thread.threadName || "New Chat";
          return (
            <div key={thread.id} className={rowClass(selectedId === thread.id)}>
              <button type="button" className={styles.rowMain} title={name} onClick={() => select(thread.id)}>
                <Avatar alt={name} {...stringAvatar(name)} />
                <span className={styles.rowText}>
                  <strong>{name}</strong>
                  <small>{thread.lastMessage || "No messages"}</small>
                </span>
              </button>
              <button
                type="button"
                className={styles.rowAction}
                aria-label={`Delete ${name}`}
                onClick={() => setDeleteId(thread.id)}
              >
                <DeleteIcon fontSize="small" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Auth0 API route, not a Next page: a client-side <Link> navigation would 500 */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/api/auth/logout" className={styles.logout}>
        <LogoutRounded fontSize="small" />
        <span>Logout</span>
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
