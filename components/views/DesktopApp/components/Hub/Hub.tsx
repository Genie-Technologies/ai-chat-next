import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { LandingSection, landingColors } from "../../landingStyles";

const messages = [
  {
    from: "Maya",
    mine: false,
    text: "Saturday still works if we leave by 10.",
  },
  {
    from: "You",
    mine: true,
    text: "I can do 10. Should we tell Jordan?",
  },
  {
    from: "Maya",
    mine: false,
    text: "Yes — he said the park is booked under his name.",
  },
  {
    from: "You",
    mine: true,
    text: "Perfect. I'll bring the cooler.",
  },
];

const railIcons = ["+", "⌂", "⌕", "✎"];

const Hero = (): JSX.Element => {
  return (
    <LandingSection
      id="ask"
      sx={{ pb: { xs: 8, md: 12 }, pt: 0 }}
    >
      <Box
        sx={{
          borderRadius: { xs: "28px", md: "36px" },
          p: { xs: 1.25, sm: 2, md: 2.5 },
          background:
            "linear-gradient(145deg, #ff7436 0%, #ff9440 42%, #ffc56a 100%)",
          boxShadow: "0 28px 70px rgba(232, 112, 42, 0.28)",
        }}
      >
        <Box
          sx={{
            bgcolor: landingColors.white,
            borderRadius: { xs: "22px", md: "28px" },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "64px minmax(0, 1.05fr) minmax(0, 0.95fr)" },
            overflow: "hidden",
            minHeight: { md: 480 },
            boxShadow: "0 12px 40px rgba(20, 20, 20, 0.08)",
          }}
        >
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              flexDirection: "column",
              alignItems: "center",
              gap: 1.5,
              py: 2.5,
              borderRight: `1px solid ${landingColors.line}`,
              bgcolor: "#faf9f7",
            }}
          >
            {railIcons.map((icon) => (
              <Box
                key={icon}
                aria-hidden
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: "12px",
                  display: "grid",
                  placeItems: "center",
                  color: landingColors.ink,
                  fontSize: "1rem",
                  bgcolor: icon === "⌕" ? landingColors.white : "transparent",
                  boxShadow: icon === "⌕" ? "0 1px 4px rgba(20,20,20,0.08)" : "none",
                }}
              >
                {icon}
              </Box>
            ))}
          </Box>

          <Box
            sx={{
              p: { xs: 2, md: 2.5 },
              borderRight: { md: `1px solid ${landingColors.line}` },
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            <Box>
              <Typography
                component="p"
                sx={{
                  fontFamily: landingColors.sans,
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: landingColors.muted,
                }}
              >
                Example thread
              </Typography>
              <Typography
                component="h2"
                sx={{
                  fontFamily: landingColors.sans,
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  color: landingColors.ink,
                  letterSpacing: "-0.02em",
                }}
              >
                Saturday plans
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25, mt: 1 }}>
              {messages.map((message) => (
                <Box
                  key={message.text}
                  sx={{
                    alignSelf: message.mine ? "flex-end" : "flex-start",
                    maxWidth: "88%",
                  }}
                >
                  <Typography
                    component="p"
                    sx={{
                      mb: 0.4,
                      px: message.mine ? 0.5 : 0,
                      textAlign: message.mine ? "right" : "left",
                      fontFamily: landingColors.sans,
                      fontSize: "0.75rem",
                      color: landingColors.muted,
                    }}
                  >
                    {message.from}
                  </Typography>
                  <Box
                    sx={{
                      px: 1.5,
                      py: 1.1,
                      borderRadius: message.mine
                        ? "16px 16px 4px 16px"
                        : "16px 16px 16px 4px",
                      bgcolor: message.mine ? landingColors.ink : "#f3f0ea",
                      color: message.mine ? "#fff" : landingColors.ink,
                      fontFamily: landingColors.sans,
                      fontSize: "0.95rem",
                      lineHeight: 1.4,
                    }}
                  >
                    {message.text}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

          <Box
            sx={{
              p: { xs: 2, md: 2.5 },
              bgcolor: "#fcfbf9",
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Box>
              <Typography
                component="p"
                sx={{
                  fontFamily: landingColors.sans,
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: landingColors.muted,
                }}
              >
                Ask this thread
              </Typography>
              <Typography
                component="p"
                sx={{
                  mt: 1.5,
                  px: 1.75,
                  py: 1.5,
                  borderRadius: "16px",
                  bgcolor: landingColors.white,
                  border: `1px solid ${landingColors.line}`,
                  fontFamily: landingColors.sans,
                  fontSize: "1rem",
                  fontWeight: 600,
                  lineHeight: 1.4,
                  color: landingColors.ink,
                }}
              >
                What did we actually decide about Saturday?
              </Typography>
            </Box>

            <Box>
              <Typography
                component="p"
                sx={{
                  fontFamily: landingColors.sans,
                  fontSize: "1.02rem",
                  lineHeight: 1.5,
                  color: landingColors.ink,
                }}
              >
                You leave at 10. Jordan booked the park under his name, and
                you&apos;re bringing the cooler.
              </Typography>
              <Typography
                component="p"
                sx={{
                  mt: 1,
                  fontFamily: landingColors.sans,
                  fontSize: "0.8rem",
                  color: landingColors.muted,
                }}
              >
                From Maya · Saturday, 9:14 AM
              </Typography>
            </Box>

            <Box sx={{ mt: "auto" }}>
              <Typography
                component="p"
                sx={{
                  mb: 0.75,
                  fontFamily: landingColors.sans,
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: landingColors.muted,
                }}
              >
                Suggested reply
              </Typography>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  px: 1.75,
                  py: 1.1,
                  borderRadius: 999,
                  bgcolor: landingColors.ink,
                  color: "#fff",
                  fontFamily: landingColors.sans,
                  fontSize: "0.92rem",
                  fontWeight: 600,
                }}
              >
                I&apos;ll bring the cooler. See you at 10.
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </LandingSection>
  );
};

export default Hero;
