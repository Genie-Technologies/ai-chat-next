"use client";

import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0/client";
import { Skeleton } from "@mui/material";

import { PageItem, croppedLogoSrc } from "../../../../utils";
import { useOpenSignup } from "../../../../views/DesktopApp/SignupDialogContext";
import { landingColors, pillButtonSx } from "../../../../views/DesktopApp/landingStyles";

interface Props {
  onSidebarOpen: () => void;
  pages: {
    landings: Array<PageItem>;
    company: Array<PageItem>;
    account: Array<PageItem>;
    secondary: Array<PageItem>;
    blog: Array<PageItem>;
    portfolio: Array<PageItem>;
  };
  colorInvert?: boolean;
}

const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Ask", href: "#ask" },
  { label: "Suggestions", href: "#suggestions" },
  { label: "Pricing", href: "#pricing" },
];

const Topbar = ({ onSidebarOpen }: Props): JSX.Element => {
  const { user, isLoading } = useUser();
  const openSignup = useOpenSignup();

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      width={1}
      gap={2}
    >
      <Box display="flex" title="ResponAi" flexShrink={0}>
        <Link href="/" style={{ textDecoration: "none", display: "flex" }}>
          <Box
            component="img"
            src={croppedLogoSrc}
            alt="ResponAi"
            sx={{ height: 36, width: "auto", display: "block" }}
          />
        </Link>
      </Box>

      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          gap: 3,
        }}
      >
        {links.map((link) => (
          <Box
            key={link.href}
            component="a"
            href={link.href}
            sx={{
              color: landingColors.ink,
              textDecoration: "none",
              fontFamily: landingColors.sans,
              fontSize: "0.95rem",
              fontWeight: 500,
              "&:hover": { opacity: 0.7 },
            }}
          >
            {link.label}
          </Box>
        ))}
      </Box>

      <Box display="flex" alignItems="center" gap={1}>
        {isLoading ? (
          <Skeleton
            variant="rounded"
            width={88}
            height={40}
            sx={{ bgcolor: "rgba(20,20,20,0.08)", borderRadius: 999 }}
          />
        ) : user ? (
          <Button component={Link} href="/chat" sx={{ ...pillButtonSx, px: 2.5 }}>
            Open chat
          </Button>
        ) : (
          <>
            <Button
              component={Link}
              href="/api/auth/login"
              sx={{
                display: { xs: "none", sm: "inline-flex" },
                color: landingColors.ink,
                textTransform: "none",
                fontWeight: 600,
                fontFamily: landingColors.sans,
                borderRadius: 999,
              }}
            >
              <Typography
                component="span"
                sx={{
                  color: landingColors.ink,
                  fontWeight: 600,
                  fontSize: "0.95rem",
                }}
              >
                Log in
              </Typography>
            </Button>
            <Button
              onClick={openSignup}
              sx={{
                ...pillButtonSx,
                px: 2.5,
                display: { xs: "none", sm: "inline-flex" },
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              Get started
            </Button>
          </>
        )}
        <Button
          onClick={() => onSidebarOpen()}
          aria-label="Menu"
          sx={{
            display: { xs: "inline-flex", md: "none" },
            minWidth: 44,
            height: 44,
            borderRadius: 999,
            color: landingColors.ink,
            border: `1px solid ${landingColors.line}`,
          }}
        >
          <MenuIcon />
        </Button>
      </Box>
    </Box>
  );
};

export default Topbar;
