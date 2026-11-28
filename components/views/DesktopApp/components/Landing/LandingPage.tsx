"use client";

import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0/client";
import { useOpenSignup } from "../../SignupDialogContext";
import {
  LandingSection,
  headlineSx,
  landingColors,
  pillButtonSx,
} from "../../landingStyles";

const Landing = (): JSX.Element => {
  const openSignup = useOpenSignup();
  const { user } = useUser();

  return (
    <LandingSection
      component="section"
      sx={{
        pt: { xs: 6, md: 9 },
        pb: { xs: 5, md: 7 },
        textAlign: "center",
      }}
    >
      <Typography
        component="p"
        sx={{
          fontFamily: landingColors.sans,
          fontSize: "0.95rem",
          fontWeight: 500,
          color: landingColors.muted,
          mb: 2,
        }}
      >
        For people who live in their messages
      </Typography>

      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 1,
          px: 1.75,
          py: 0.75,
          mb: 3,
          borderRadius: 999,
          border: `1px solid ${landingColors.line}`,
          bgcolor: "rgba(255,255,255,0.72)",
          color: landingColors.ink,
          fontFamily: landingColors.sans,
          fontSize: "0.875rem",
          fontWeight: 600,
        }}
      >
        Answers from your real messages
      </Box>

      <Typography component="h1" sx={{ ...headlineSx, mb: 3 }}>
        Know what your chats
        <br />
        <Box component="span" sx={{ fontStyle: "italic" }}>
          actually
        </Box>{" "}
        mean.
      </Typography>

      <Typography
        component="p"
        sx={{
          maxWidth: 640,
          mx: "auto",
          mb: 4,
          fontFamily: landingColors.sans,
          fontSize: { xs: "1.05rem", md: "1.2rem" },
          lineHeight: 1.5,
          color: landingColors.muted,
        }}
      >
        Ask any thread a question. ResponAi searches the real history and
        answers in seconds — then suggests what to say next.
      </Typography>

      {user ? (
        <Button component={Link} href="/chat" sx={pillButtonSx}>
          Open chat
        </Button>
      ) : (
        <Button onClick={openSignup} sx={pillButtonSx}>
          Get started
        </Button>
      )}

      <Typography
        component="p"
        sx={{
          mt: 1.5,
          fontFamily: landingColors.sans,
          fontSize: "0.875rem",
          color: landingColors.muted,
        }}
      >
        Free for a limited time.
      </Typography>
    </LandingSection>
  );
};

export default Landing;
