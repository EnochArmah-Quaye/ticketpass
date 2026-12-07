import { ChangeEvent, ReactElement, useState } from "react";
import FieldLabel from "@/components/auth/FieldLabel";
import IconInput from "@/components/auth/IconInput";
import PasswordStrengthMeter from "@/components/auth/PasswordStrengthMeter";

interface Props {
  isRegisterMode: boolean;
}

export default function PasswordField({ isRegisterMode }: Props): ReactElement {
  const [password, setPassword] = useState<string>("");
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setPassword(event.target.value);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <FieldLabel htmlFor="password">Password</FieldLabel>
        {!isRegisterMode && (
          <a
            className="font-label-md text-xs text-primary hover:underline font-medium"
            href="#"
          >
            Forgot password?
          </a>
        )}
      </div>
      <IconInput
        id="password"
        icon="lock"
        type={isVisible ? "text" : "password"}
        placeholder="••••••••••••"
        required
        value={password}
        onChange={handleChange}
        trailing={
          <button
            className="absolute right-3.5 top-2.5 text-outline hover:text-on-surface p-0.5"
            type="button"
            onClick={() => setIsVisible((prev) => !prev)}
          >
            <span className="material-symbols-outlined text-lg">
              {isVisible ? "visibility_off" : "visibility"}
            </span>
          </button>
        }
      />
      {isRegisterMode && <PasswordStrengthMeter password={password} />}
    </div>
  );
}
