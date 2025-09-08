const setCookie = ({ accessToken, refreshToken }) => {
  document.cookie = `accessToken=${accessToken}`;
  document.cookie = `refreshToken=${refreshToken}`;
};

const getCookie = (tokenName) => {
  const token = document.cookie.trim().split(";").find((item) => item.trim().split("=")[0] === tokenName);
  return token?.trim().split("=")[1];
};

export { setCookie, getCookie };
