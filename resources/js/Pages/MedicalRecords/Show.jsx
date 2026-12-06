import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";

export default function Show({ auth, record }) {
    const patientFields = [
        ["Nationalité", record.nationality],
        ["Date de naissance", record.birth_date],
        ["Date de visite", record.visit_date],
        ["Poste de travail", record.work_position],
        ["Date d'embauche", record.hiring_date],
        ["Nature de l'examen", record.exam_type],
        ["À revoir le", record.review_date],
        ["Date du document", record.medical_date],
    ];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-lg font-bold text-gray-800 dark:text-white sm:text-xl">
                    Détail du patient
                </h2>
            }
        >
            <Head title="Détail médical" />

            <div className="mx-auto w-full max-w-3xl">
                <div className="rounded-xl bg-white p-4 shadow transition-colors duration-300 sm:p-6 md:p-8 dark:bg-gray-900">
                    {/* PATIENT NAME */}
                    <div className="mb-6 border-b border-gray-200 pb-5 dark:border-gray-700">
                        <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                            Dossier médical
                        </p>

                        <h2 className="break-words text-xl font-bold text-gray-800 dark:text-white sm:text-2xl">
                            {record.first_name} {record.last_name}
                        </h2>
                    </div>

                    {/* PATIENT INFORMATION */}
                    <section>
                        <h3 className="mb-4 text-base font-bold text-gray-800 dark:text-white sm:text-lg">
                            Informations du patient
                        </h3>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {patientFields.map(([label, value]) => (
                                <div
                                    key={label}
                                    className="min-w-0 rounded-lg bg-gray-50 p-3 transition-colors sm:p-4 dark:bg-gray-800"
                                >
                                    <p className="mb-1 text-xs font-medium text-gray-500 dark:text-gray-400 sm:text-sm">
                                        {label}
                                    </p>

                                    <p className="break-words text-sm font-semibold text-gray-800 dark:text-gray-100">
                                        {value || "—"}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* MEDICAL REPORT */}
                    <section className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 transition-colors sm:p-5 dark:border-amber-900 dark:bg-amber-950/30">
                        <h3 className="mb-4 text-base font-bold text-gray-800 dark:text-amber-200 sm:text-lg">
                            Compte rendu médical
                        </h3>

                        <div>
                            <p className="mb-1 text-sm font-medium text-gray-600 dark:text-gray-400">
                                Résultat
                            </p>

                            <p className="break-words text-base font-bold text-gray-800 dark:text-white">
                                {record.medical_result || "Non renseigné"}
                            </p>
                        </div>

                        <div className="mt-4 border-t border-amber-200 pt-4 dark:border-amber-900">
                            <p className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                                Conclusion
                            </p>

                            <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-800 dark:text-gray-200">
                                {record.conclusion || "—"}
                            </p>
                        </div>
                    </section>

                    {/* ACTIONS */}
                    <div className="mt-6 flex flex-col gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:justify-end dark:border-gray-700">
                        <Link
                            href={route("medical-records.index")}
                            className="w-full rounded-lg border border-gray-300 px-5 py-2.5 text-center text-sm font-medium text-gray-700 hover:bg-gray-50 sm:w-auto dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                        >
                            Retour
                        </Link>

                        <Link
                            href={route("medical-records.edit", record.id)}
                            className="w-full rounded-lg bg-orange-500 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-orange-600 sm:w-auto"
                        >
                            Modifier
                        </Link>

                        <Link
                            href={route("medical-records.print", record.id)}
                            className="w-full rounded-lg bg-blue-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-800 sm:w-auto"
                        >
                            Imprimer
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
