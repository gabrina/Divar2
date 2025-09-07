import React, { useState } from "react";
import SendOTPForm from "../components/templates/SendOTPForm";
import CheckOTPForm from "../components/templates/CheckOTPForm";

function AuthPage() {
    const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  return (
    <div>
      {step === 1 && (
        <SendOTPForm setStep={setStep} mobile={mobile} setMobile={setMobile} />
      )}
      {step === 2 && <CheckOTPForm mobile={mobile} setStep={setStep} />}
    </div>
  );
}

export default AuthPage;
