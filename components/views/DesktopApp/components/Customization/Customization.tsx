import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { LandingSection, landingColors } from "../../landingStyles";

const problems = [
  {
    title: "The decision is buried",
    body: "The plan is hundreds of messages up. The part that mattered is one line.",
  },
  {
    title: "A generic chatbot was not there",
    body: "It can draft a reply. It cannot tell you what you already agreed.",
  },
  {
    title: "Memory edits the chat",
    body: "You answer the version you remember, and miss what they actually said.",
  },
];

const steps = [
  {
    number: "01",
    title: "Talk in the thread",
    body: "Messages stay live over websockets, so the history you ask about is the history you just had.",
  },
  {
    number: "02",
    title: "Ask anything",
    body: "Embeddings and similarity search pull the moments that match the question.",
  },
  {
    number: "03",
    title: "Get the answer",
    body: "You get the answer, plus a suggested reply written from that history.",
  },
];

const outcomes = [
  {
    id: undefined,
    title: "Ask your history",
    body: "“What did we actually decide?” answered from the thread.",
  },
  {
    id: "suggestions",
    title: "Suggested replies",
    body: "The next message based on this chat, not a blank-model guess.",
  },
  {
    id: undefined,
    title: "Find the moment",
    body: "The lines that match the question, without scrolling.",
  },
  {
    id: undefined,
    title: "Stay current",
    body: "New messages are part of the next answer.",
  },
];

const sectionTitleSx = {
  fontFamily: landingColors.serif,
  fontWeight: 500,
  fontSize: { xs: "2.1rem", md: "2.75rem" },
  lineHeight: 1.1,
  letterSpacing: "-0.03em",
  color: landingColors.ink,
};

const Customization = (): JSX.Element => {
  return (
    <Box>
      <LandingSection sx={{ pb: { xs: 8, md: 11 } }}>
        <Typography component="h2" sx={{ ...sectionTitleSx, mb: 4, maxWidth: 640 }}>
          Rereading the thread is the slow part.
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
            gap: 2,
          }}
        >
          {problems.map((problem) => (
            <Box
              key={problem.title}
              sx={{
                p: 3,
                borderRadius: "20px",
                bgcolor: landingColors.white,
                border: `1px solid ${landingColors.line}`,
              }}
            >
              <Typography
                component="h3"
                sx={{
                  mb: 1,
                  fontFamily: landingColors.sans,
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: landingColors.ink,
                }}
              >
                {problem.title}
              </Typography>
              <Typography
                component="p"
                sx={{
                  fontFamily: landingColors.sans,
                  fontSize: "0.98rem",
                  lineHeight: 1.5,
                  color: landingColors.muted,
                }}
              >
                {problem.body}
              </Typography>
            </Box>
          ))}
        </Box>
      </LandingSection>

      <LandingSection id="how-it-works" sx={{ pb: { xs: 8, md: 11 } }}>
        <Typography component="h2" sx={{ ...sectionTitleSx, mb: 1 }}>
          Ask once. Get the moment that mattered.
        </Typography>
        <Typography
          component="p"
          sx={{
            mb: 4,
            maxWidth: 560,
            fontFamily: landingColors.sans,
            fontSize: "1.05rem",
            lineHeight: 1.5,
            color: landingColors.muted,
          }}
        >
          Three steps. No scrolling back through the thread.
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
            gap: 2,
          }}
        >
          {steps.map((step) => (
            <Box key={step.number} sx={{ p: { xs: 0.5, md: 1 } }}>
              <Typography
                component="p"
                sx={{
                  mb: 1.5,
                  fontFamily: landingColors.serif,
                  fontSize: "1.75rem",
                  fontStyle: "italic",
                  color: landingColors.ink,
                }}
              >
                {step.number}
              </Typography>
              <Typography
                component="h3"
                sx={{
                  mb: 1,
                  fontFamily: landingColors.sans,
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: landingColors.ink,
                }}
              >
                {step.title}
              </Typography>
              <Typography
                component="p"
                sx={{
                  fontFamily: landingColors.sans,
                  fontSize: "0.98rem",
                  lineHeight: 1.55,
                  color: landingColors.muted,
                }}
              >
                {step.body}
              </Typography>
            </Box>
          ))}
        </Box>
      </LandingSection>

      <LandingSection sx={{ pb: { xs: 8, md: 12 } }}>
        <Typography component="h2" sx={{ ...sectionTitleSx, mb: 4 }}>
          What you walk away with
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2,
          }}
        >
          {outcomes.map((outcome) => (
            <Box
              key={outcome.title}
              id={outcome.id}
              sx={{
                p: { xs: 2.5, md: 3.5 },
                minHeight: { md: 180 },
                borderRadius: "24px",
                bgcolor: landingColors.card,
                scrollMarginTop: "96px",
              }}
            >
              <Typography
                component="h3"
                sx={{
                  mb: 1,
                  fontFamily: landingColors.sans,
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: landingColors.ink,
                }}
              >
                {outcome.title}
              </Typography>
              <Typography
                component="p"
                sx={{
                  maxWidth: 420,
                  fontFamily: landingColors.sans,
                  fontSize: "1rem",
                  lineHeight: 1.5,
                  color: landingColors.muted,
                }}
              >
                {outcome.body}
              </Typography>
            </Box>
          ))}
        </Box>
      </LandingSection>
    </Box>
  );
};

export default Customization;
