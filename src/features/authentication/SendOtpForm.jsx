import React, { useState } from "react";
import TextField from "../../ui/TextField";
import { useMutation } from "@tanstack/react-query";
import { getOtp } from "../../services/authService";

function SendOtpForm({ setStep }) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const { isPending, mutateAsync, error, data } = useMutation({
    mutationFn: getOtp,
  });
  const sendOtpHandler = async (e) => {
    e.preventDefault();
    try {
      const data = await mutateAsync({ phoneNumber });
      setStep(2);
      console.log(data.message);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <form className="space-y-4" onSubmit={sendOtpHandler}>
        <TextField
          label="  شماره موبایل"
          name="phonenumber"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
        <div>
          {isPending ? (
            <button className="btn btn--primary w-full" type="submit">
              ارسال کد تایید
            </button>
          ) : (
            <p>... is loadinh</p>
          )}
        </div>
      </form>
    </div>
  );
}

export default SendOtpForm;
