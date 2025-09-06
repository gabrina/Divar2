import api from "../configs/api";

const sendOTP = async ({ mobile }) => {
  try {
    const data = await api.post("auth/send-otp", { mobile });
    return { data };
  } catch (error) {
    return { error };
  }
};

const checkOTP = async ({ mobile, code }) => {
  try {
    const data = await api.post("auth/check-otp", { mobile, code });
    return { data };
  } catch (error) {
    return { error };
  }
};

export { sendOTP, checkOTP };
