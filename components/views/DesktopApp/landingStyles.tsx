import React from "react";
import Box from "@mui/material/Box";
import { SxProps, Theme } from "@mui/material/styles";

export const landingColors = {
  ink: "#141414",
  muted: "#5e5a55",
  canvas: "#fbfaf7",
  white: "#ffffff",
  line: "rgba(20, 20, 20, 0.08)",
  card: "#f4f1eb",
  serif: 'var(--font-serif), "Newsreader", Georgia, serif',
  sans: 'var(--font-sans), "Inter", sans-serif',
};

export const pillButtonSx = {
  bgcolor: landingColors.ink,
  color: "#fff",
  borderRadius: 999,
  px: 3,
  py: 1.25,
  minHeight: 48,
  fontFamily: landingColors.sans,
  fontSize: "1rem",
  fontWeight: 600,
  letterSpacing: "-0.01em",
  textTransform: "none",
  boxShadow: "none",
  "&:hover": {
    bgcolor: "#2c2c2c",
    boxShadow: "none",
  },
};

export const landingNav = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Ask", href: "#ask" },
  { label: "Suggestions", href: "#suggestions" },
  { label: "Pricing", href: "#pricing" },
] as const;

export const navLinkSx = {
  color: landingColors.ink,
  textDecoration: "none",
  fontFamily: landingColors.sans,
  fontSize: "0.95rem",
  fontWeight: 500,
  borderRadius: "4px",
  "&:hover": { opacity: 0.72 },
  "&:focus-visible": {
    outline: `2px solid ${landingColors.ink}`,
    outlineOffset: 4,
  },
};

export const headlineSx = {
  fontFamily: landingColors.serif,
  fontWeight: 500,
  fontSize: { xs: "2.75rem", sm: "3.6rem", md: "4.6rem" },
  lineHeight: 1.02,
  letterSpacing: "-0.03em",
  color: landingColors.ink,
};

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  component?: React.ElementType;
  sx?: SxProps<Theme>;
}

export function LandingSection({
  id,
  children,
  component = "section",
  sx,
}: SectionProps): JSX.Element {
  return (
    <Box
      id={id}
      component={component}
      sx={[
        {
          maxWidth: 1120,
          width: "100%",
          mx: "auto",
          px: { xs: 2, md: 3 },
          scrollMarginTop: "96px",
        },
        ...(sx == null ? [] : Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
}
