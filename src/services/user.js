import api from "../configs/api";

const fetchProfile = () => api.get("user/whoami").then((res) => res || false);

export { fetchProfile };
