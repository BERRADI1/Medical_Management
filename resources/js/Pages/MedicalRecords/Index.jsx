import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";

export default function Index({ auth, records, filters }) {
    const [search, setSearch] = useState(filters.search || "");

    const handleSearch = (e) => {
        e.preventDefault();

        router.get(
            route("medical-records.index"),
            { search },
            { preserveState: true, replace: true },
        );
    };

    const handleDelete = (id) => {
        if (confirm("Voulez-vous supprimer cette fiche ?")) {
            router.delete(route("medical-records.destroy", id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white sm:text-xl">
                    Gestion des fiches médicales
                </h2>
            }
        >
            <Head title="Fiches médicales" />

            <div className="w-full space-y-5">
                {/* SEARCH + NEW RECORD */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <form
                        onSubmit={handleSearch}
                        className="flex w-full flex-col gap-2 sm:max-w-lg sm:flex-row"
                    >
                        <input
                            type="text"
                            placeholder="Rechercher un patient..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500"
                        />

                        <button
                            type="submit"
                            className="w-full cursor-pointer rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700 sm:w-auto dark:bg-slate-700 dark:hover:bg-slate-600"
                        >
                            Rechercher
                        </button>
                    </form>

                    <Link
                        href={route("medical-records.create")}
                        className="w-full rounded-lg bg-blue-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-800 sm:w-auto"
                    >
                        + Nouvelle fiche
                    </Link>
                </div>

                {/* DESKTOP TABLE */}
                <div className="hidden overflow-x-auto rounded-xl bg-white shadow dark:bg-gray-900 sm:block">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200">
                            <tr>
                                <th className="whitespace-nowrap p-4">
                                    Patient
                                </th>
                                <th className="whitespace-nowrap p-4">
                                    Date visite
                                </th>
                                <th className="whitespace-nowrap p-4">
                                    Nature examen
                                </th>
                                <th className="whitespace-nowrap p-4">
                                    Résultat
                                </th>
                                <th className="whitespace-nowrap p-4">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="text-gray-700 dark:text-gray-300">
                            {records.data.map((record) => (
                                <tr
                                    key={record.id}
                                    className="border-t border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
                                >
                                    <td className="p-4 font-medium text-gray-800 dark:text-white">
                                        {record.first_name} {record.last_name}
                                    </td>

                                    <td className="whitespace-nowrap p-4">
                                        {record.visit_date}
                                    </td>

                                    <td className="p-4">{record.exam_type}</td>

                                    <td className="p-4">
                                        {record.medical_result ||
                                            "Non renseigné"}
                                    </td>

                                    <td className="whitespace-nowrap p-4">
                                        <div className="flex flex-wrap gap-3">
                                            <Link
                                                href={route(
                                                    "medical-records.show",
                                                    record.id,
                                                )}
                                                className="text-blue-600 hover:underline dark:text-blue-400"
                                            >
                                                Voir
                                            </Link>

                                            <Link
                                                href={route(
                                                    "medical-records.edit",
                                                    record.id,
                                                )}
                                                className="text-orange-600 hover:underline dark:text-orange-400"
                                            >
                                                Modifier
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    handleDelete(record.id)
                                                }
                                                className="cursor-pointer text-red-600 hover:underline dark:text-red-400"
                                            >
                                                Supprimer
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {records.data.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="p-6 text-center text-gray-500 dark:text-gray-400"
                                    >
                                        Aucun patient trouvé.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* MOBILE CARDS */}
                <div className="space-y-3 sm:hidden">
                    {records.data.map((record) => (
                        <div
                            key={record.id}
                            className="rounded-xl bg-white p-4 text-gray-800 shadow dark:bg-gray-900 dark:text-gray-200"
                        >
                            <div className="mb-3 border-b border-gray-200 pb-3 dark:border-gray-700">
                                <h3 className="break-words text-base font-semibold text-gray-800 dark:text-white">
                                    {record.first_name} {record.last_name}
                                </h3>

                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                    Date visite :{" "}
                                    {record.visit_date || "Non renseignée"}
                                </p>
                            </div>

                            <div className="space-y-2 text-sm">
                                <p>
                                    <span className="font-medium text-gray-600 dark:text-gray-400">
                                        Nature examen :
                                    </span>{" "}
                                    {record.exam_type}
                                </p>

                                <p>
                                    <span className="font-medium text-gray-600 dark:text-gray-400">
                                        Résultat :
                                    </span>{" "}
                                    {record.medical_result || "Non renseigné"}
                                </p>
                            </div>

                            <div className="mt-4 flex flex-wrap gap-3 border-t border-gray-200 pt-3 text-sm dark:border-gray-700">
                                <Link
                                    href={route(
                                        "medical-records.show",
                                        record.id,
                                    )}
                                    className="font-medium text-blue-600 dark:text-blue-400"
                                >
                                    Voir
                                </Link>

                                <Link
                                    href={route(
                                        "medical-records.edit",
                                        record.id,
                                    )}
                                    className="font-medium text-orange-600 dark:text-orange-400"
                                >
                                    Modifier
                                </Link>

                                <button
                                    onClick={() => handleDelete(record.id)}
                                    className="cursor-pointer font-medium text-red-600 dark:text-red-400"
                                >
                                    Supprimer
                                </button>
                            </div>
                        </div>
                    ))}

                    {records.data.length === 0 && (
                        <div className="rounded-xl bg-white p-6 text-center text-sm text-gray-500 shadow dark:bg-gray-900 dark:text-gray-400">
                            Aucun patient trouvé.
                        </div>
                    )}
                </div>

                {/* PAGINATION */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                    {records.links.map((link, index) => (
                        <button
                            key={index}
                            disabled={!link.url}
                            onClick={() => router.visit(link.url)}
                            className={`min-w-9 rounded-lg border px-3 py-2 text-sm ${
                                link.active
                                    ? "border-blue-700 bg-blue-700 text-white"
                                    : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
                            } ${
                                !link.url
                                    ? "cursor-not-allowed opacity-40"
                                    : "cursor-pointer"
                            }`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
