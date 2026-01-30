import { useState, FormEvent } from "react";
import { useTranslation } from "next-i18next";

export default function NewsletterForm() {
  const { t } = useTranslation("common");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(t("newsletter_error"));
      return;
    }

    setSuccess(true);
    setEmail("");
  };

  if (success) {
    return (
      <div
        data-testid="newsletter-success"
        className="p-4 bg-green-100 text-green-800 rounded-md"
      >
        {t("newsletter_success")}
      </div>
    );
  }

  return (
    <form data-testid="newsletter-form" onSubmit={handleSubmit} className="space-y-3">
      <h3 className="text-lg font-semibold">{t("newsletter_title")}</h3>
      <input
        data-testid="newsletter-email"
        type="email"
        placeholder={t("newsletter_placeholder")}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        data-testid="newsletter-submit"
        type="submit"
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
      >
        {t("newsletter_submit")}
      </button>
      {error && (
        <div
          data-testid="newsletter-error"
          className="p-2 bg-red-100 text-red-800 text-sm rounded-md"
        >
          {error}
        </div>
      )}
    </form>
  );
}
