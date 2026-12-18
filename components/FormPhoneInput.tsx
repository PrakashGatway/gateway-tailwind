"use client";

import { useController, type Control } from "react-hook-form";
import PhoneInput, { validateInternationalPhone } from "./PhoneInput";

export default function FormPhoneInput({ control, name, className, placeholder, optional = false }: {
  control: Control<any>;
  name: string;
  className?: string;
  placeholder?: string;
  optional?: boolean;
}) {
  const { field, fieldState } = useController({
    control, name, defaultValue: "",
    rules: { validate: (value: string) => (!value && optional) || validateInternationalPhone(value) },
  });
  return <>
    <PhoneInput name={field.name} value={field.value || ""} onChange={field.onChange}
      onBlur={field.onBlur} inputRef={field.ref} className={className}
      placeholder={placeholder} invalid={!!fieldState.error} />
    {fieldState.error && <p role="alert" className="mt-1 text-xs text-red-600">{fieldState.error.message}</p>}
  </>;
}
