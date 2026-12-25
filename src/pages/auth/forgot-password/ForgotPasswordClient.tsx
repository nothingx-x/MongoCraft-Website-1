import Button from "@/components/ui/Button.tsx";
import Input from "@/components/ui/Input.tsx";
import FontAwesomePreact from "@/components/ui/FontAwesomePreact.tsx";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons/faEnvelope";
import { faLock } from "@fortawesome/free-solid-svg-icons/faLock";

function EmailLabel() {
  return (
    <span className={"login__label"}>
      <FontAwesomePreact icon={faEnvelope} />
      ایمیل
    </span>
  );
}

function PasswordLabel() {
  return (
    <span className={"login__label"}>
      <FontAwesomePreact icon={faLock} />
      رمزعبور
    </span>
  );
}

export default function ForgotPasswordClient() {
  return (
    <form className={"login-forum"}>
      <Input placeholder="ایمیل" type="text" label={<EmailLabel />} />
      <Input
        placeholder="آخرین رمزعبوری که یادته (اختیاری)"
        type="password"
        label={<PasswordLabel />}
      />
      <Button
        className={"button-login"}
        as={"a"}
        href={"/auth/login"}
        variant={"ghost"}
      >
        حساب داری؟
      </Button>

      <Button>بازیابی رمزعبور</Button>
    </form>
  );
}
