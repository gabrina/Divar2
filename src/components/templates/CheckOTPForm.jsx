import { useState } from "react";
import { toast } from "react-toastify";
import { checkOTP } from "../../utils/auth";
import { getCookie, setCookie } from "../../utils/cookie";
import { useNavigate } from "react-router-dom";

function CheckOTPForm({ mobile, setStep }) {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const submitHandler = async (event) => {
    event.preventDefault();
    // console.log(code);

    if (code.length !== 5) {
      toast.warn("کد ورود 5 رقمی را وارد کنید");
      return;
    }

    //code is right, let's check it
    const { data, error } = await checkOTP({ mobile, code });
    if (error && error.status === 401) {
      toast.error("کد شما اشتباه است یا منقضی شده است");
      return;
    } else if (error && error.status !== 401) {
      toast.error("خطایی پیش آمده لطفا مجددا امتحان کنید");
      return;
    }

    if (data) {
      const { accessToken, refreshToken } = data.data;
      setCookie({ accessToken, refreshToken });
      navigate("/");
    }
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
