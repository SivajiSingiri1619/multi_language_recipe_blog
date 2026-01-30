import Link from "next/link";
import { useRouter } from "next/router";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Header() {
  const router = useRouter();

  return (
    <header className="bg-white shadow-sm print:hidden">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" locale={router.locale} className="text-2xl font-bold text-gray-800">
          🍳 Recipe Blog
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" locale={router.locale} className="text-gray-700 hover:text-blue-600">
            Home
          </Link>
          <Link href="/recipes" locale={router.locale} className="text-gray-700 hover:text-blue-600">
            Recipes
          </Link>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
