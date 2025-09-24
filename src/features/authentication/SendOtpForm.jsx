import TextField from "../../ui/TextField";

function SendOtpForm({ onSubmit, phoneNumber, onChange,isSendingOtp }) {
  return (
    <div>
      <form className="space-y-4" onSubmit={onSubmit}>
        <TextField
          label="  شماره موبایل"
          name="phonenumber"
          value={phoneNumber}
          onChange={onChange}
        />
        <div>
          {isSendingOtp ? (
            <button className="btn btn--primary w-full" type="submit">
              ارسال کد تایید
            </button>
          ) : (
            <p>... is loading</p>
          )}
        </div>
      </form>
    </div>
  );
}

export default SendOtpForm;
