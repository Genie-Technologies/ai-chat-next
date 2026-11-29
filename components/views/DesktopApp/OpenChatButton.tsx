"use client";

import React, { useRef, useState } from "react";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { SxProps, Theme } from "@mui/material/styles";
import Link from "next/link";
import { pillButtonSx } from "./landingStyles";

type OpenChatButtonProps = {
  sx?: SxProps<Theme>;
  fullWidth?: boolean;
};

function isModifiedClick(event: React.MouseEvent): boolean {
  return (
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  );
}

export function useOpenChatLoading(): {
  loading: boolean;
  onClick: (event: React.MouseEvent) => void;
} {
  const pending = useRef(false);
  const [loading, setLoading] = useState(false);

  const onClick = (event: React.MouseEvent) => {
    if (isModifiedClick(event)) {
      return;
    }

    if (pending.current) {
      event.preventDefault();
      return;
    }

    pending.current = true;
    setLoading(true);
  };

  return { loading, onClick };
}

export function OpenChatSpinner(): JSX.Element {
  return (
    <CircularProgress
      size={18}
      thickness={5}
      aria-hidden
      sx={{ color: "inherit" }}
    />
  );
}

const OpenChatButton = ({ sx, fullWidth }: OpenChatButtonProps): JSX.Element => {
  const { loading, onClick } = useOpenChatLoading();

  return (
    <Button
      component={Link}
      href="/chat"
      fullWidth={fullWidth}
      aria-busy={loading}
      aria-label={loading ? "Opening chat" : undefined}
      onClick={onClick}
      sx={[
        pillButtonSx,
        { gap: 1, whiteSpace: "nowrap" },
        ...(sx ? (Array.isArray(sx) ? sx : [sx]) : []),
      ]}
    >
      {loading && <OpenChatSpinner />}
      Open chat
    </Button>
  );
};

export default OpenChatButton;
