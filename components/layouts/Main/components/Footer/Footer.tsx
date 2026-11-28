"use client";

import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0/client";
import { croppedLogoSrc } from "../../../../utils";
import { useOpenSignup } from "../../../../views/DesktopApp/SignupDialogContext";
import { landingColors, pillButtonSx } from "../../../../views/DesktopApp/landingStyles";

const Footer = (): JSX.Element => {
  const { user } = useUser();
  const openSignup = useOpenSignup();

  return (
    <Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        width={1}
        gap={2}
        flexDirection={{ xs: "column", sm: "row" }}
      >
        <Link href="/" style={{ textDecoration: "none", display: "inline-flex" }}>
          <Box
            component="img"
            src={croppedLogoSrc}
            alt="ResponAi"
            sx={{ height: 36, width: "auto", display: "block" }}
          />
        </Link>
        <Box display="flex" alignItems="center" gap={3}>
          <Box
            component="a"
            href="#how-it-works"
            sx={{
              color: landingColors.ink,
              textDecoration: "none",
              fontFamily: landingColors.sans,
              fontWeight: 500,
            }}
          >
            How it works
          </Box>
          {user ? (
            <Button component={Link} href="/chat" sx={{ ...pillButtonSx, minHeight: 40, py: 0.75 }}>
              Open chat
            </Button>
          ) : (
            <Button onClick={openSignup} sx={{ ...pillButtonSx, minHeight: 40, py: 0.75 }}>
              Get started
            </Button>
          )}
        </Box>
      </Box>
      <Typography
        align="center"
        sx={{
          mt: 4,
          fontFamily: landingColors.sans,
          fontSize: "0.875rem",
          color: landingColors.muted,
        }}
      >
        &copy; ResponAi. 2023, United States. All rights reserved
      </Typography>
      <Typography
        align="center"
        component="p"
        sx={{
          mt: 1,
          fontFamily: landingColors.sans,
          fontSize: "0.75rem",
          lineHeight: 1.5,
          color: landingColors.muted,
        }}
      >
        When you visit or interact with our sites, services or tools, we or
        our authorised service providers may use cookies for storing
        information to help provide you with a better, faster and safer
        experience and for marketing purposes.
      </Typography>
    </Box>
  );
};

export default Footer;
