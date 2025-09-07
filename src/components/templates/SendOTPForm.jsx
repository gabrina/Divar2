import { toast } from "react-toastify";
import api from "../../configs/api";
import { sendOTP } from "../../utils/auth";

function SendOTPForm({ setStep, mobile, setMobile }) {
  const submitHandler = async (event) => {
    event.preventDefault();

    const iranPhoneRegex = /^(?:(?:0098|98|0)?9\d{9})$/;
    if (!iranPhoneRegex.test(mobile)) {
      toast.warn("شماره همراه اشتباه است");
      return;
    }

    //phone number is right,let's get a otp
    const { data, error } = await sendOTP({ mobile });
    if (error) {
      toast.error("مشکلی پیش آمده، مجددا تلاش کنید");
    }

    if (data) {
      toast.success("کد تأیید به شماره همراه شما ارسال شد");
      setStep(2);
    }
  };
  return (
    <form onSubmit={submitHandler}>
      <h3>ورود به حساب کاربری</h3>
      <h3>شمارهٔ موبایل خود را وارد کنید</h3>
      <p>قبل از ثبت آگهی، لطفاً وارد حساب خود شوید.</p>
      <p>کد تأیید به این شماره پیامک می‌شود.</p>
      <input
        type="text"
        placeholder="شماره موبایل"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      />
      <button>تأیید</button>
    </form>
  );
}

export default SendOTPForm;
