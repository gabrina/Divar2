import { useState } from "react";
import { toast } from "react-toastify";
import { checkOTP } from "../../utils/auth";

function CheckOTPForm({ mobile, setStep }) {
  const [code, setCode] = useState("");
  const submitHandler = async (event) => {
    event.preventDefault();
    console.log(code);

    if (code.length !== 5) {
      toast.warn("کد ورود 5 رقمی را وارد کنید");
      return;
    }

    //code is right, let's check it
    const { data, error } = await checkOTP({ mobile, code });
  };
  return (
    <form onSubmit={submitHandler}>
      <h3>ورود به حساب کاربری</h3>
      <h3>کد تأیید را وارد کنید</h3>
      <p>کد پیامک‌ شده به شمارۀ «{mobile}» را وارد کنید.</p>
      <input
        type="text"
        placeholder="کد تأیید 5 رقمی"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <button>ورود</button>
      <button onClick={() => setStep(1)}>تغییر شماره همراه</button>
    </form>
  );
}

export default CheckOTPForm;
