"use client";
import { Role, AuthMode } from "@/lib/auth-types";
import { FormEvent, useState } from "react";
import AuthModeToggle from "@/components/auth/AuthModeToggle";
import RoleSelector from "@/components/auth/RoleSelector";
import SocialAuthButtons from "@/components/auth/SocialAuthButtons";
import FormDivider from "@/components/auth/FormDivider";
import FieldLabel from "@/components/auth/FieldLabel";
import IconInput from "@/components/auth/IconInput";
import PhoneField from "@/components/auth/PhoneField";
import PasswordField from "@/components/auth/PasswordField";
import TermsCheckbox from "@/components/auth/TermsCheckbox";

interface AuthModeContent {
  heading: string;
  subheading: string;
  submitLabel: string;
  switchPrompt: string;
  switchLabel: string;
}

const AUTH_MODE_CONTENT: Record<AuthMode, AuthModeContent> = {
  register: {
    heading: "Get Started with TicketPass",
    subheading: "Select your role and create your Ghana verified profile.",
    submitLabel: "Create TicketPass Account",
    switchPrompt: "Already have an active account?",
    switchLabel: "Sign In here",
  },
  signin: {
    heading: "Welcome Back to TicketPass",
    subheading: "Enter your Ghana phone or registered email to manage passes.",
    submitLabel: "Sign In to TicketPass",
    switchPrompt: "Don't have a TicketPass profile?",
    switchLabel: "Create Account",
  },
};

interface NameField {
  label: string;
  placeholder: string;
}

const NAME_FIELD_BY_ROLE: Record<Role, NameField> = {
  attendee: {
    label: "Full Legal Name (as on Ghana Card)",
    placeholder: "Kwame Mensah",
  },
  organizer: {
    label: "Organization / Promoter Brand Name",
    placeholder: "EchoHouse Live Ghana",
  },
};

interface Props {
  selectedRole: Role;
  onRoleChange: (role: Role) => void;
}

export default function AuthFormPanel({
  selectedRole,
  onRoleChange,
}: Props) {
  const [mode, setMode] = useState<AuthMode>("register");

  const isRegister = mode === "register";
  const content = AUTH_MODE_CONTENT[mode];
  const nameField = NAME_FIELD_BY_ROLE[selectedRole];

  // Structure only: API wiring comes in a later pass.
  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
  };

  return (
    <section className="lg:col-span-7 p-6 sm:p-10 lg:p-12 bg-surface-container-lowest flex flex-col justify-center">
      {/* Form Header & Toggle Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="font-headline-md text-2xl font-bold text-on-surface">
            {content.heading}
          </h2>
          <p className="font-body-sm text-on-surface-variant text-sm mt-0.5">
            {content.subheading}
          </p>
        </div>
        <AuthModeToggle mode={mode} onModeChange={setMode} />
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {isRegister && (
          <RoleSelector selectedRole={selectedRole} onRoleChange={onRoleChange} />
        )}

        <SocialAuthButtons />
        <FormDivider />

        {/* Input Fields Grid */}
        <div className="space-y-4">
          {isRegister && (
            <div>
              <FieldLabel htmlFor="full_name" spaced>
                {nameField.label}
              </FieldLabel>
              <IconInput
                id="full_name"
                icon="person"
                type="text"
                placeholder={nameField.placeholder}
                required
              />
            </div>
          )}

          <PhoneField />

          <div>
            <FieldLabel htmlFor="email" spaced>
              Email Address
            </FieldLabel>
            <IconInput
              id="email"
              icon="alternate_email"
              type="email"
              placeholder="kwame.mensah@gmail.com"
              required
            />
          </div>

          <PasswordField isRegisterMode={isRegister} />
        </div>

        {isRegister && <TermsCheckbox />}

        {/* Primary Submit CTA Button */}
        <button
          className="w-full h-12 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-lg text-sm font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
          type="submit"
        >
          <span>{content.submitLabel}</span>
          <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </button>

        {/* Alternative Mode Switch & Enterprise Link */}
        <div className="pt-1 flex flex-col sm:flex-row items-center justify-between text-xs text-on-surface-variant gap-2">
          <p>
            <span>{content.switchPrompt}</span>
            <button
              className="text-primary font-bold hover:underline ml-1"
              type="button"
              onClick={() =>
                setMode((prev) => (prev === "register" ? "signin" : "register"))
              }
            >
              {content.switchLabel}
            </button>
          </p>
          <a
            className="text-on-surface-variant hover:text-primary font-medium flex items-center gap-1"
            href="#"
          >
            <span>Enterprise Organizer Sales</span>
            <span className="material-symbols-outlined text-xs">open_in_new</span>
          </a>
        </div>
      </form>
    </section>
  );
}
