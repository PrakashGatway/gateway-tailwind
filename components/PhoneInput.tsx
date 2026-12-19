"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getCountries, getCountryCallingCode, parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/max";
import { Check, ChevronDown, Search } from "lucide-react";
import "flag-icons/css/flag-icons.min.css";

const names = new Intl.DisplayNames(["en"], { type: "region" });
const countries = getCountries().map((code) => ({
  code, name: names.of(code) || code, dial: getCountryCallingCode(code),
})).sort((a, b) => a.name.localeCompare(b.name));

export function validateInternationalPhone(value: string) {
  if (!value) return "Phone number is required";
  return !!parsePhoneNumberFromString(value)?.isValid() || "Enter a valid phone number for the selected country";
}

type Props = {
  value?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  name?: string;
  inputRef?: (element: HTMLInputElement | null) => void;
  className?: string;
  placeholder?: string;
  invalid?: boolean;
  disabled?: boolean;
};

export default function PhoneInput({ value = "", onChange, onBlur, name, inputRef, className = "", placeholder = "Phone number", invalid, disabled }: Props) {
  const [country, setCountry] = useState<CountryCode>("IN");
  const [digits, setDigits] = useState("");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const emitted = useRef<string | undefined>(undefined);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (value === emitted.current) return;
    const parsed = value.startsWith("+") ? parsePhoneNumberFromString(value) : undefined;
    if (parsed?.country) {
      setCountry(parsed.country);
      setDigits(parsed.nationalNumber);
    } else {
      setDigits(value.replace(/\D/g, ""));
    }
  }, [value]);

  useEffect(() => {
    if (!open) return;
    const place = () => {
      const rect = root.current?.getBoundingClientRect();
      if (!rect) return;
      const width = Math.min(288, window.innerWidth - 16);
      const height = Math.min(280, window.innerHeight - 16);
      setPosition({
        left: Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)),
        top: Math.max(8, rect.bottom + height + 8 <= window.innerHeight
          ? rect.bottom + 4 : rect.top - height - 4),
      });
    };
    place();
    search.current?.focus();
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node) && !popup.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      document.removeEventListener("pointerdown", close);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

  const options = useMemo(() => countries.filter(({ name, code, dial }) =>
    `${name} ${code} +${dial}`.toLowerCase().includes(query.toLowerCase().trim())
  ), [query]);

  function publish(next: string) {
    emitted.current = next;
    onChange(next);
  }

  function update(raw: string) {
    if (raw.trim().startsWith("+")) {
      const parsed = parsePhoneNumberFromString(raw);
      if (parsed?.country) {
        setCountry(parsed.country);
        setDigits(parsed.nationalNumber);
        publish(parsed.number);
        return;
      }
    }
    const next = raw.replace(/\D/g, "").slice(0, 15);
    setDigits(next);
    publish(next ? `+${getCountryCallingCode(country)}${next}` : "");
  }

  function choose(code: CountryCode) {
    setCountry(code);
    setOpen(false);
    setQuery("");
    publish(digits ? `+${getCountryCallingCode(code)}${digits}` : "");
  }

  return (
    <div ref={root} className="relative w-full" onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <div className={`flex min-w-0 items-center overflow-hidden border bg-white focus-within:ring-2 ${className ? "" : "rounded-xl focus-within:ring-red-400/40"} ${invalid ? "border-red-500" : "border-gray-300"} ${className}`}>
        <button type="button" disabled={disabled} aria-label="Select phone country code" aria-expanded={open}
          onClick={() => { setQuery(""); setOpen(!open); }}
          className={`flex shrink-0 items-center gap-1 border-r border-gray-200 px-2.5 text-sm text-gray-700 ${className ? "h-full" : "py-2.5"}`}>
          <span aria-hidden className={`fi fi-${country.toLowerCase()} !bg-cover rounded-sm`} style={{ width: 20, height: 15 }} />
          <span>+{getCountryCallingCode(country)}</span><ChevronDown className="h-3.5 w-3.5" />
        </button>
        <input ref={inputRef} name={name} data-track-value={value} type="tel" inputMode="tel" autoComplete="tel-national" disabled={disabled}
          value={digits} onChange={(event) => update(event.target.value)} onBlur={onBlur}
          aria-label="Phone number" aria-invalid={invalid || undefined} placeholder={placeholder}
          className={`min-w-0 flex-1 bg-transparent px-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 ${className ? "h-full" : "py-2.5"}`} />
      </div>
      {open && createPortal(<div ref={popup} onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}
        style={{ top: position.top, left: position.left }}
        className="fixed z-[9999] w-72 max-w-[calc(100vw-16px)] rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
        <div className="mb-1 flex items-center gap-2 rounded-lg border border-gray-200 px-2">
          <Search className="h-4 w-4 text-gray-500" />
          <input ref={search} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search country or code"
            onKeyDown={(event) => { if (event.key === "Enter") event.preventDefault(); }}
            aria-label="Search countries" className="w-full py-2 text-sm text-gray-900 outline-none" />
        </div>
        <div className="max-h-56 overflow-y-auto">
          {options.map(({ code, name: label, dial }) => <button key={code} type="button" onClick={() => choose(code)}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm text-gray-800 hover:bg-gray-100">
            <span aria-hidden className={`fi fi-${code.toLowerCase()} !bg-cover shrink-0 rounded-sm`} style={{ width: 20, height: 15 }} />
            <span className="flex-1">{label}</span><span className="text-gray-500">+{dial}</span>
            {code === country && <Check className="h-4 w-4 text-red-600" />}
          </button>)}
          {!options.length && <p className="p-3 text-sm text-gray-500">No countries found</p>}
        </div>
      </div>, document.body)}
    </div>
  );
}
