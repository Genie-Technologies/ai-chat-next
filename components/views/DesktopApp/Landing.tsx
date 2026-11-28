"use client";

import React from "react";
import Box from "@mui/material/Box";
import Main from "../../layouts/Main";
import { Customization, LandingPage, Hub, Pricings } from "./components";
import { SignupDialogProvider } from "./SignupDialogContext";
import { landingColors } from "./landingStyles";

const Landing = (): JSX.Element => {
  return (
    <SignupDialogProvider>
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: landingColors.canvas,
          color: landingColors.ink,
          fontFamily: landingColors.sans,
          backgroundImage: `
            radial-gradient(ellipse 70% 42% at 8% -8%, rgba(255, 196, 140, 0.72), transparent 62%),
            radial-gradient(ellipse 60% 40% at 96% 0%, rgba(176, 214, 230, 0.75), transparent 58%)
          `,
          backgroundRepeat: "no-repeat",
        }}
      >
        <Main>
          <LandingPage />
          <Hub />
          <Customization />
          <Pricings />
        </Main>
      </Box>
    </SignupDialogProvider>
  );
};

export default Landing;
