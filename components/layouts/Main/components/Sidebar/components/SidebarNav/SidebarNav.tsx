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

import { PageItem, croppedLogoSrc } from "../../../../../../utils";
import { useOpenSignup } from "../../../../../../views/DesktopApp/SignupDialogContext";
import { landingColors, pillButtonSx } from "../../../../../../views/DesktopApp/landingStyles";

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

const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Ask", href: "#ask" },
  { label: "Suggestions", href: "#suggestions" },
  { label: "Pricing", href: "#pricing" },
];

const SidebarNav = ({ onClose }: Props): JSX.Element => {
  const { user } = useUser();
  const openSignup = useOpenSignup();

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
          {links.map((link) => (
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
          <ListItem disablePadding>
            {user ? (
              <ListItemButton
                component={Link}
                href="/chat"
                onClick={onClose}
                sx={{ borderRadius: 2 }}
              >
                <ListItemText
                  primary="Open chat"
                  primaryTypographyProps={{
                    fontFamily: landingColors.sans,
                    fontWeight: 600,
                    color: landingColors.ink,
                  }}
                />
              </ListItemButton>
            ) : (
              <ListItemButton
                component={Link}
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
        </List>
        {!user && (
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
