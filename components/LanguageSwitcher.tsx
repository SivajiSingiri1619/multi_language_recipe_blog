import Link from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";

export default function LanguageSwitcher() {
  const router = useRouter();
  const { t } = useTranslation("common");
  const { locales, locale: activeLocale, asPath } = router;

  return (
    <div data-testid="language-switcher" className="flex gap-2">
      {locales?.map((locale) => {
        const isActive = locale === activeLocale;
        return (
          <Link
            key={locale}
            href={asPath}
            locale={locale}
            className={`px-3 py-1 rounded ${
              isActive
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {locale.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}
