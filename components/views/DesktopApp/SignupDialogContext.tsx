"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import Dialog from "../../GeneralDialog/Dialog";
import SignUpForm from "../../Signup/Signup";

const SignupDialogContext = createContext<(() => void) | null>(null);

export function useOpenSignup(): () => void {
  const openSignup = useContext(SignupDialogContext);
  if (!openSignup) {
    throw new Error("useOpenSignup must be used within SignupDialogProvider");
  }
  return openSignup;
}

export function SignupDialogProvider({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  const [open, setOpen] = useState(false);
  const openSignup = useCallback(() => setOpen(true), []);
  const closeSignup = useCallback(() => setOpen(false), []);

  return (
    <SignupDialogContext.Provider value={openSignup}>
      {children}
      <Dialog
        open={open}
        handleClose={closeSignup}
        showActions={false}
      >
        <SignUpForm />
      </Dialog>
    </SignupDialogContext.Provider>
  );
}
