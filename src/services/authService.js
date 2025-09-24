import http from "./httpService";

export default function getOtp(data) {
  return http.post("user/get-otp", data).then(({data})=>data.data);
}
export default function checkOtp(data) {
  return http.post("user/check-otp", data);
}
