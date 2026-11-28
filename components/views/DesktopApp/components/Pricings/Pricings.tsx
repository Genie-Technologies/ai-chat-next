"use client";

import React, { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0/client";
import { useOpenSignup } from "../../SignupDialogContext";
import {
  LandingSection,
  headlineSx,
  landingColors,
  pillButtonSx,
} from "../../landingStyles";

const included = [
  "Unlimited questions on your threads",
  "Suggested replies written from that history",
  "Search that finds the matching lines",
];

const faqs: Array<{ id: string; question: string; answer: React.ReactNode }> = [
  {
    id: "chatgpt",
    question: "Is this just ChatGPT?",
    answer:
      "No. A general chatbot answers from its training. ResponAi answers from the messages in the thread you ask about. Embeddings and similarity search find the lines that match the question.",
  },
  {
    id: "source",
    question: "Does it answer from the internet or my messages?",
    answer:
      "It answers from your messages. Similarity search pulls the parts of the thread that match the question, and the reply is written from those.",
  },
  {
    id: "suggestions",
    question: "How are suggestions different?",
    answer:
      "A suggestion is drafted from what this conversation already said, so it follows the thread instead of guessing from a blank prompt.",
  },
  {
    id: "reread",
    question: "Do I have to reread the thread?",
    answer:
      "No. Ask the question. You do not scroll the thread to find the moment.",
  },
  {
    id: "privacy",
    question: "What happens to my messages?",
    answer: (
      <>
        ResponAi uses the messages in a thread to answer questions about that
        thread and to suggest a reply. The privacy policy is at{" "}
        <Box
          component="a"
          href="https://responai.com/privacy-policy"
          sx={{ color: landingColors.ink, textUnderlineOffset: "3px" }}
        >
          responai.com/privacy-policy
        </Box>
        .
      </>
    ),
  },
];

const Pricing = (): JSX.Element => {
  const openSignup = useOpenSignup();
  const { user } = useUser();
  const [expanded, setExpanded] = useState<string | false>(false);

  const startButton = () =>
    user ? (
      <Button component={Link} href="/chat" sx={pillButtonSx}>
        Open chat
      </Button>
    ) : (
      <Button onClick={openSignup} sx={pillButtonSx}>
        Get started
      </Button>
    );

  return (
    <Box>
      <LandingSection id="pricing" sx={{ pb: { xs: 8, md: 12 } }}>
        <Box
          sx={{
            px: { xs: 2.5, md: 6 },
            py: { xs: 4, md: 7 },
            borderRadius: { xs: "24px", md: "32px" },
            bgcolor: landingColors.white,
            border: `1px solid ${landingColors.line}`,
            textAlign: "center",
          }}
        >
          <Typography
            component="p"
            sx={{
              mb: 1.5,
              fontFamily: landingColors.sans,
              fontSize: "0.8rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: landingColors.muted,
            }}
          >
            Pricing
          </Typography>
          <Typography
            component="h2"
            sx={{
              fontFamily: landingColors.serif,
              fontWeight: 500,
              fontSize: { xs: "2.4rem", md: "3.4rem" },
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: landingColors.ink,
            }}
          >
            Free for a limited time.
          </Typography>
          <Typography
            component="p"
            sx={{
              maxWidth: 520,
              mx: "auto",
              mt: 2,
              mb: 3,
              fontFamily: landingColors.sans,
              fontSize: "1.05rem",
              lineHeight: 1.5,
              color: landingColors.muted,
            }}
          >
            Questions on your threads, suggested replies, and search across the
            history. One plan while it is free.
          </Typography>
          <Box
            component="ul"
            sx={{
              listStyle: "none",
              p: 0,
              m: "0 auto 28px",
              maxWidth: 460,
              textAlign: "left",
            }}
          >
            {included.map((item) => (
              <Box
                component="li"
                key={item}
                sx={{
                  py: 1.25,
                  borderTop: `1px solid ${landingColors.line}`,
                  fontFamily: landingColors.sans,
                  fontSize: "1rem",
                  color: landingColors.ink,
                  "&:last-of-type": {
                    borderBottom: `1px solid ${landingColors.line}`,
                  },
                }}
              >
                {item}
              </Box>
            ))}
          </Box>
          {startButton()}
        </Box>
      </LandingSection>

      <LandingSection sx={{ pb: { xs: 8, md: 12 } }}>
        <Typography
          component="h2"
          sx={{
            mb: 3,
            fontFamily: landingColors.serif,
            fontWeight: 500,
            fontSize: { xs: "2.1rem", md: "2.75rem" },
            letterSpacing: "-0.03em",
            color: landingColors.ink,
          }}
        >
          Questions worth asking first
        </Typography>
        {faqs.map((faq) => (
          <Accordion
            key={faq.id}
            disableGutters
            elevation={0}
            expanded={expanded === faq.id}
            onChange={(_, isExpanded) =>
              setExpanded(isExpanded ? faq.id : false)
            }
            sx={{
              bgcolor: "transparent",
              color: landingColors.ink,
              borderBottom: `1px solid ${landingColors.line}`,
              "&:before": { display: "none" },
              "& .MuiAccordionSummary-root.Mui-focusVisible": {
                bgcolor: "rgba(20, 20, 20, 0.06)",
              },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: landingColors.ink }} />}
              aria-controls={`${faq.id}-content`}
              id={`${faq.id}-header`}
              sx={{
                px: 0,
                "& .MuiAccordionSummary-content": { my: 2 },
              }}
            >
              <Typography
                component="h3"
                sx={{
                  fontFamily: landingColors.sans,
                  fontSize: { xs: "1.05rem", md: "1.15rem" },
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  color: landingColors.ink,
                }}
              >
                {faq.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 0, pb: 2.5 }}>
              <Typography
                component="p"
                sx={{
                  maxWidth: 680,
                  fontFamily: landingColors.sans,
                  fontSize: "1rem",
                  lineHeight: 1.55,
                  color: landingColors.muted,
                }}
              >
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </LandingSection>

      <LandingSection sx={{ pb: { xs: 10, md: 14 }, textAlign: "center" }}>
        <Typography component="h2" sx={headlineSx}>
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
            maxWidth: 560,
            mx: "auto",
            mt: 2.5,
            mb: 3.5,
            fontFamily: landingColors.sans,
            fontSize: "1.05rem",
            lineHeight: 1.5,
            color: landingColors.muted,
          }}
        >
          Ask a thread a question. Get the answer from the real history, then
          a reply you can send.
        </Typography>
        {startButton()}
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
    </Box>
  );
};

export default Pricing;
