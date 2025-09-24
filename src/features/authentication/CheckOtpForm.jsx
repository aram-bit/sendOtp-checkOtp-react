import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import OTPInput from "react-otp-input";
import { checkOtp } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";

function CheckOtpForm({ phoneNumber ,onBack}) {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const { data, error, isPending, mutateAsync } = useMutation({
    mutationFn: checkOtp,
  });
  const checkOtpHandler = async (e) => {
    e.preventDefault();
    try {
      const { user } = await mutateAsync({ phoneNumber, otp });
      if (user.isActive) {
        // push to pannel based on role
      } else {
        navigate("/complete-profile");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <button onClick={onBack}>
        <HiArrowRight />
      </button>
      <form className="space-y-10" onSubmit={checkOtpHandler}>
        <p className="font-bold text-secondary-800">کد تایید را وارد کنید</p>
        <OTPInput
          value={otp}
          onChange={setOtp}
          numInputs={6}
          renderSeparator={<span>-</span>}
          renderInput={(props) => <input {...props} type="number" />}
          containerStyle="flex flex-row-reverse gap-x-2 justify-center"
          inputStyle={{
            width: "2.5rem",
            padding: "0.5rem 0.2rem",
            border: "1px solid rgb(var(--color-primary-400))",
            borderRadius: "0.5rem",
          }}
        />
        <button className="btn btn--primary w-full" type="submit">
          {" "}
          تایید
        </button>
      </form>
    </div>
  );
}

export default CheckOtpForm;
