import React from "react";
import SendOtpForm from "../features/authentication/SendOtpForm";
import CheckOtpForm from "../features/authentication/CheckOtpForm";

function Auth() {
  return (
    <div className="flex justify-center pt-10">
      <div className="w-full sm:max-w-sm">
        <SendOtpForm />
        <CheckOtpForm />
      </div>
    </div>
  );
}

export default Auth;
