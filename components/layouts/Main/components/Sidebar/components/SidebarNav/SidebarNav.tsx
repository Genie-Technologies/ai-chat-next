"use client";

import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0/client";
import Skeleton from "@mui/material/Skeleton";

import { PageItem, croppedLogoSrc } from "../../../../../../utils";
import { useOpenSignup } from "../../../../../../views/DesktopApp/SignupDialogContext";
import {
  OpenChatSpinner,
  useOpenChatLoading,
} from "../../../../../../views/DesktopApp/OpenChatButton";
import {
  landingColors,
  landingNav,
  pillButtonSx,
} from "../../../../../../views/DesktopApp/landingStyles";

interface Props {
  onClose?: () => void;
  pages?: {
    landings: Array<PageItem>;
    company: Array<PageItem>;
    account: Array<PageItem>;
    secondary: Array<PageItem>;
    blog: Array<PageItem>;
    portfolio: Array<PageItem>;
  };
}

const SidebarNav = ({ onClose }: Props): JSX.Element => {
  const { user, isLoading } = useUser();
  const openSignup = useOpenSignup();
  const { loading: openingChat, onClick: onOpenChat } = useOpenChatLoading();

  return (
    <Box sx={{ color: landingColors.ink, bgcolor: landingColors.canvas, height: "100%" }}>
      <Box width={1} paddingX={2} paddingY={1}>
        <Link href="/" style={{ textDecoration: "none", display: "inline-flex" }} onClick={onClose}>
          <Box
            component="img"
            src={croppedLogoSrc}
            alt="ResponAi"
            sx={{ height: 36, width: "auto", display: "block" }}
          />
        </Link>
      </Box>
      <Box paddingX={1} paddingY={1}>
        <List>
          {landingNav.map((link) => (
            <ListItem key={link.href} disablePadding>
              <ListItemButton
                component="a"
                href={link.href}
                onClick={onClose}
                sx={{ borderRadius: 2 }}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    fontFamily: landingColors.sans,
                    fontWeight: 600,
                    color: landingColors.ink,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
          {!isLoading && (
            <ListItem disablePadding>
              {user ? (
                <ListItemButton
                  component={Link}
                  href="/chat"
                  aria-busy={openingChat}
                  aria-label={openingChat ? "Opening chat" : undefined}
                  onClick={onOpenChat}
                  sx={{ borderRadius: 2, gap: 1 }}
                >
                  <ListItemText
                    primary="Open chat"
                    primaryTypographyProps={{
                      fontFamily: landingColors.sans,
                      fontWeight: 600,
                      color: landingColors.ink,
                    }}
                  />
                  {openingChat && <OpenChatSpinner />}
                </ListItemButton>
              ) : (
                <ListItemButton
                  component="a"
                  href="/api/auth/login"
                  onClick={onClose}
                  sx={{ borderRadius: 2 }}
                >
                  <ListItemText
                    primary="Log in"
                    primaryTypographyProps={{
                      fontFamily: landingColors.sans,
                      fontWeight: 600,
                      color: landingColors.ink,
                    }}
                  />
                </ListItemButton>
              )}
            </ListItem>
          )}
        </List>
        {isLoading ? (
          <Box px={1} pt={1}>
            <Skeleton
              variant="rounded"
              height={48}
              sx={{ bgcolor: "rgba(20,20,20,0.08)", borderRadius: 999 }}
            />
          </Box>
        ) : !user && (
          <Box px={1} pt={1}>
            <Button
              fullWidth
              onClick={() => {
                onClose?.();
                openSignup();
              }}
              sx={pillButtonSx}
            >
              Get started
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default SidebarNav;
