"use client";

import React, { createContext, useContext, useState } from "react";
import Dialog from "../../GeneralDialog/Dialog";
import SignUpForm from "../../Signup/Signup";

const SignupDialogContext = createContext<() => void>(() => {});

export function useOpenSignup(): () => void {
  return useContext(SignupDialogContext);
}

export function SignupDialogProvider({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <SignupDialogContext.Provider value={() => setOpen(true)}>
      {children}
      <Dialog
        open={open}
        handleClose={() => setOpen(false)}
        showActions={false}
      >
        <SignUpForm />
      </Dialog>
    </SignupDialogContext.Provider>
  );
}
