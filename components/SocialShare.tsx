import { useTranslation } from "next-i18next";

type SocialShareProps = {
  url: string;
  title: string;
};

export default function SocialShare({ url, title }: SocialShareProps) {
  const { t } = useTranslation("common");

  const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
    url
  )}&text=${encodeURIComponent(title)}`;

  return (
    <div className="flex gap-3 items-center">
      <span className="text-sm font-medium text-gray-600">Share:</span>
      <a
        data-testid="social-share-twitter"
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm"
      >
        {t("share_twitter")}
      </a>
    </div>
  );
}
