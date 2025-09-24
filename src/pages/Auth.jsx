import React, { useState } from "react";
import SendOtpForm from "../features/authentication/SendOtpForm";
import CheckOtpForm from "../features/authentication/CheckOtpForm";

function Auth() {
  const [step, setStep] = useState();
  const [phoneNumber, setPhoneNumber] = useState("");
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <SendOtpForm
            setStep={setStep}
            phoneNumber={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        );
      case 2:
        return (
          <CheckOtpForm phoneNumber={phoneNumber} onBack={() => setStep(1)} />
        );

      default:
        return null;
    }
  };
  return (
    <div className="flex justify-center pt-10">
      <div className="w-full sm:max-w-sm">{renderStep()}</div>
    </div>
  );
}

export default Auth;
