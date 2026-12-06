import ApplicationLogo from "@/Components/ApplicationLogo";
import Dropdown from "@/Components/Dropdown";
import NavLink from "@/Components/NavLink";
import ResponsiveNavLink from "@/Components/ResponsiveNavLink";
import { Link, usePage } from "@inertiajs/react";
import { useState } from "react";
import { useTheme } from "@/Contexts/ThemeContext";

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;

    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    const { darkMode, toggleDarkMode } = useTheme();

    return (
        <div className="min-h-screen bg-gray-100 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-gray-100">
            {/* NAVBAR */}
            <nav className="border-b border-gray-100 bg-white transition-colors duration-300 dark:border-gray-800 dark:bg-gray-900">
                <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        {/* LOGO */}
                        <div className="flex shrink-0 items-center">
                            <Link href={route("medical-records.index")}>
                                <ApplicationLogo className="block h-8 w-auto sm:h-10" />
                            </Link>
                        </div>

                        {/* DESKTOP NAVIGATION */}
                        <div className="hidden space-x-8 sm:flex sm:items-center">
                            <NavLink
                                href={route("medical-records.index")}
                                active={route().current("medical-records.*")}
                            >
                                Dossiers médicaux
                            </NavLink>
                            <NavLink
                                href={route("medical-statistics.index")}
                                active={route().current(
                                    "medical-statistics.index",
                                )}
                            >
                                Statistiques
                            </NavLink>
                        </div>

                        {/* DESKTOP ACTIONS */}
                        <div className="hidden items-center gap-4 sm:flex">
                            {/* DARK MODE BUTTON */}
                            <button
                                type="button"
                                onClick={toggleDarkMode}
                                className="rounded-full p-2 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 dark:text-yellow-400 dark:hover:bg-gray-800"
                                aria-label="Changer le thème"
                                title={darkMode ? "Mode clair" : "Mode sombre"}
                            >
                                {darkMode ? (
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle
                                            cx="12"
                                            cy="12"
                                            r="4"
                                            strokeWidth="2"
                                        />
                                        <path
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l-1.42 1.42m11.3 11.3 1.42 1.42"
                                        />
                                    </svg>
                                ) : (
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M20.5 15.5A8.5 8.5 0 018.5 3.5a8.5 8.5 0 1012 12z"
                                        />
                                    </svg>
                                )}
                            </button>

                            {/* USER DROPDOWN */}
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <button
                                        type="button"
                                        className="inline-flex items-center rounded-md border border-transparent bg-white px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 focus:outline-none dark:bg-gray-900 dark:text-gray-300 dark:hover:text-white"
                                    >
                                        {user.name}

                                        <svg
                                            className="ms-2 h-4 w-4"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </button>
                                </Dropdown.Trigger>

                                <Dropdown.Content>
                                    <Dropdown.Link
                                        href={route("medical-records.index")}
                                    >
                                        Dossiers médicaux
                                    </Dropdown.Link>
                                    <Dropdown.Link
                                        href={route("medical-statistics.index")}
                                    >
                                        Statistiques médicales
                                    </Dropdown.Link>

                                    <Dropdown.Link
                                        href={route("logout")}
                                        method="post"
                                        as="button"
                                    >
                                        Log Out
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>

                        {/* MOBILE ACTIONS */}
                        <div className="flex items-center gap-2 sm:hidden">
                            <button
                                type="button"
                                onClick={toggleDarkMode}
                                className="rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-yellow-400 dark:hover:bg-gray-800"
                                aria-label="Changer le thème"
                            >
                                {darkMode ? "☀️" : "🌙"}
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    setShowingNavigationDropdown(
                                        (previous) => !previous,
                                    )
                                }
                                className="rounded-md p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                                aria-label="Ouvrir le menu"
                                aria-expanded={showingNavigationDropdown}
                            >
                                <svg
                                    className="h-6 w-6"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    {showingNavigationDropdown ? (
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    ) : (
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M4 6h16M4 12h16M4 18h16"
                                        />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* MOBILE NAVIGATION */}
                <div
                    className={`sm:hidden ${
                        showingNavigationDropdown ? "block" : "hidden"
                    }`}
                >
                    <div className="space-y-1 border-t border-gray-200 px-3 pb-3 pt-2 dark:border-gray-800">
                        <ResponsiveNavLink
                            href={route("medical-records.index")}
                            active={route().current("medical-records.*")}
                        >
                            Dossiers médicaux
                        </ResponsiveNavLink>

                        <ResponsiveNavLink
                            href={route("logout")}
                            method="post"
                            as="button"
                        >
                            Log Out
                        </ResponsiveNavLink>
                    </div>
                </div>
            </nav>

            {/* PAGE HEADER */}
            {header && (
                <header className="bg-white shadow transition-colors duration-300 dark:bg-gray-900 dark:shadow-gray-950">
                    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            {/* MAIN CONTENT */}
            <main className="mx-auto w-full max-w-7xl px-3 py-4 transition-colors duration-300 sm:px-6 sm:py-6 lg:px-8">
                {children}
            </main>
        </div>
    );
}
