export const studyCountries = [
  "United Kingdom", "USA", "Germany", "Australia", "Canada", "Dubai",
  "France", "New Zealand", "Brazil",
];

export function studyCountryFromSlug(slug?: string) {
  if (!slug) return "";
  const normalized = slug.toLowerCase().replace(/[-_]+/g, " ").trim();
  const aliases: Record<string, string> = {
    uk: "United Kingdom",
    "united kingdom": "United Kingdom",
    usa: "USA",
    "united states": "USA",
    "united states of america": "USA",
    us: "USA",
  };
  return aliases[normalized] ||
    studyCountries.find((country) => country.toLowerCase() === normalized) ||
    normalized.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export const phoneValidation = {
  required: "Phone number is required",
  validate: (value: string) => {
    const digits = value.replace(/\D/g, "");
    return (/^[+\d\s().-]+$/.test(value) && digits.length >= 10 && digits.length <= 15) ||
      "Enter a valid phone number with 10–15 digits";
  },
};

export function normalizePhone(value: string) {
  const trimmed = value.trim();
  return (trimmed.startsWith("+") ? "+" : "") + trimmed.replace(/\D/g, "");
}
