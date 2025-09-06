import { useState } from "react";
import api from "./configs/api";
import SendOTPForm from "./components/templates/SendOTPForm";
import CheckOTPForm from "./components/templates/CheckOTPForm";
import { ToastContainer } from "react-toastify";

function App() {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");

  // api.get("category").then((res) => console.log(res));
  // console.log(response);
  return (
    <div>
      {step === 1 && (
        <SendOTPForm setStep={setStep} mobile={mobile} setMobile={setMobile} />
      )}
      {step === 2 && <CheckOTPForm mobile={mobile} setStep={setStep} />}
      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default App;
