import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link } from "@inertiajs/react";
import { useTheme } from "@/Contexts/ThemeContext";

export default function GuestLayout({ children }) {
    const { darkMode, toggleDarkMode } = useTheme();

    return (
        <div className="relative flex min-h-screen flex-col items-center bg-gray-100 px-4 pt-6 transition-colors duration-300 dark:bg-gray-950 sm:justify-center sm:pt-0">
            {/* DARK MODE BUTTON */}
            <button
                type="button"
                onClick={toggleDarkMode}
                className="absolute right-5 top-5 rounded-full p-3 text-gray-700 transition hover:bg-gray-200 dark:text-yellow-400 dark:hover:bg-gray-800"
                title={darkMode ? "Mode clair" : "Mode sombre"}
                aria-label="Changer le thème"
            >
                {darkMode ? "☀️" : "🌙"}
            </button>

            {/* LOGO */}
            <div>
                <Link href="/">
                    <ApplicationLogo className="h-20 w-20" />
                </Link>
            </div>

            {/* CONTENT */}
            <div className="mt-6 w-full overflow-hidden rounded-lg bg-white px-6 py-4 shadow-md transition-colors duration-300 dark:bg-gray-900 dark:shadow-gray-950/50 sm:max-w-md sm:rounded-lg">
                {children}
            </div>
        </div>
    );
}
