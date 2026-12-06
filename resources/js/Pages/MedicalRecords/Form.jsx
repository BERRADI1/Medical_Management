import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Form({ auth, record, examTypes }) {
    const { data, setData, post, put, processing, errors } = useForm({
        first_name: record?.first_name || "",
        last_name: record?.last_name || "",
        nationality: record?.nationality || "",
        birth_date: record?.birth_date || "",
        work_position: record?.work_position || "",
        hiring_date: record?.hiring_date || "",
        visit_date: record?.visit_date || "",
        review_date: record?.review_date || "",
        exam_type: record?.exam_type || examTypes?.[0] || "",
        medical_date: record?.medical_date || "",
        medical_result: record?.medical_result || "",
        conclusion: record?.conclusion || "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (record) {
            put(route("medical-records.update", record.id));
        } else {
            post(route("medical-records.store"));
        }
    };

    const inputClass = (name) =>
        `w-full min-w-0 rounded-lg border bg-white px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500 ${
            errors[name]
                ? "border-red-500 dark:border-red-500"
                : "border-gray-300 dark:border-gray-700"
        }`;

    const labelClass =
        "mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300";

    const errorMessage = (name) =>
        errors[name] ? (
            <p className="mt-1 text-sm text-red-600">{errors[name]}</p>
        ) : null;

    const inputFields = [
        ["first_name", "Prénom", "text"],
        ["last_name", "Nom", "text"],
        ["nationality", "Nationalité", "text"],
        ["birth_date", "Date de naissance", "date"],
        ["work_position", "Poste de travail", "text"],
    ];

    return (
        <AuthenticatedLayout
            auth={auth}
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    {record
                        ? "Modifier le dossier médical"
                        : "Ajouter un dossier médical"}
                </h2>
            }
        >
            <Head
                title={
                    record
                        ? "Modifier le dossier médical"
                        : "Ajouter un dossier médical"
                }
            />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <div className="overflow-hidden rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800 sm:p-8">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* INFORMATIONS DU PATIENT */}
                            <section>
                                <h3 className="mb-5 border-b border-gray-200 pb-3 text-base font-bold text-gray-800 dark:border-gray-700 dark:text-white sm:text-lg">
                                    Informations du patient
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                                    {inputFields.map(([name, label, type]) => (
                                        <div key={name}>
                                            <label
                                                htmlFor={name}
                                                className={labelClass}
                                            >
                                                {label}
                                            </label>

                                            <input
                                                id={name}
                                                type={type}
                                                value={data[name]}
                                                onChange={(e) =>
                                                    setData(
                                                        name,
                                                        e.target.value,
                                                    )
                                                }
                                                className={inputClass(name)}
                                            />

                                            {errorMessage(name)}
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* DATES ET NATURE DE L'EXAMEN */}
                            <section>
                                <h3 className="mb-5 border-b border-gray-200 pb-3 text-base font-bold text-gray-800 dark:border-gray-700 dark:text-white sm:text-lg">
                                    Dates et examen médical
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                                    {/* DATE D'EMBAUCHE */}
                                    <div>
                                        <label
                                            htmlFor="hiring_date"
                                            className={labelClass}
                                        >
                                            Date d'embauche
                                        </label>

                                        <input
                                            id="hiring_date"
                                            type="date"
                                            value={data.hiring_date}
                                            onChange={(e) =>
                                                setData(
                                                    "hiring_date",
                                                    e.target.value,
                                                )
                                            }
                                            className={inputClass(
                                                "hiring_date",
                                            )}
                                        />

                                        {errorMessage("hiring_date")}
                                    </div>

                                    {/* ESPACE VIDE POUR ALIGNEMENT */}
                                    <div className="hidden sm:block"></div>

                                    {/* DATE DE LA VISITE */}
                                    <div>
                                        <label
                                            htmlFor="visit_date"
                                            className={labelClass}
                                        >
                                            Date de la visite
                                        </label>

                                        <input
                                            id="visit_date"
                                            type="date"
                                            value={data.visit_date}
                                            onChange={(e) =>
                                                setData(
                                                    "visit_date",
                                                    e.target.value,
                                                )
                                            }
                                            className={inputClass("visit_date")}
                                        />

                                        {errorMessage("visit_date")}
                                    </div>

                                    {/* A REVOIR LE */}
                                    <div>
                                        <label
                                            htmlFor="review_date"
                                            className={labelClass}
                                        >
                                            À revoir le
                                        </label>

                                        <input
                                            id="review_date"
                                            type="date"
                                            value={data.review_date}
                                            onChange={(e) =>
                                                setData(
                                                    "review_date",
                                                    e.target.value,
                                                )
                                            }
                                            className={inputClass(
                                                "review_date",
                                            )}
                                        />

                                        {errorMessage("review_date")}
                                    </div>

                                    {/* NATURE DE L'EXAMEN */}
                                    <div>
                                        <label
                                            htmlFor="exam_type"
                                            className={labelClass}
                                        >
                                            Nature de l'examen
                                        </label>

                                        <select
                                            id="exam_type"
                                            value={data.exam_type}
                                            onChange={(e) =>
                                                setData(
                                                    "exam_type",
                                                    e.target.value,
                                                )
                                            }
                                            className={inputClass("exam_type")}
                                        >
                                            {examTypes?.map((type) => (
                                                <option key={type} value={type}>
                                                    {type}
                                                </option>
                                            ))}
                                        </select>

                                        {errorMessage("exam_type")}
                                    </div>

                                    {/* DATE DU DOCUMENT */}
                                    <div>
                                        <label
                                            htmlFor="medical_date"
                                            className={labelClass}
                                        >
                                            Date du document
                                        </label>

                                        <input
                                            id="medical_date"
                                            type="date"
                                            value={data.medical_date}
                                            onChange={(e) =>
                                                setData(
                                                    "medical_date",
                                                    e.target.value,
                                                )
                                            }
                                            className={inputClass(
                                                "medical_date",
                                            )}
                                        />

                                        {errorMessage("medical_date")}
                                    </div>
                                </div>
                            </section>

                            {/* COMPTE RENDU MÉDICAL */}
                            <section>
                                <h3 className="mb-5 border-b border-gray-200 pb-3 text-base font-bold text-gray-800 dark:border-gray-700 dark:text-white sm:text-lg">
                                    Compte rendu médical
                                </h3>

                                <div className="space-y-5">
                                    <div>
                                        <label
                                            htmlFor="medical_result"
                                            className={labelClass}
                                        >
                                            Résultat médical
                                        </label>

                                        <textarea
                                            id="medical_result"
                                            rows="4"
                                            value={data.medical_result}
                                            onChange={(e) =>
                                                setData(
                                                    "medical_result",
                                                    e.target.value,
                                                )
                                            }
                                            className={inputClass(
                                                "medical_result",
                                            )}
                                            placeholder="Saisir le résultat médical..."
                                        />

                                        {errorMessage("medical_result")}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="conclusion"
                                            className={labelClass}
                                        >
                                            Conclusion
                                        </label>

                                        <textarea
                                            id="conclusion"
                                            rows="4"
                                            value={data.conclusion}
                                            onChange={(e) =>
                                                setData(
                                                    "conclusion",
                                                    e.target.value,
                                                )
                                            }
                                            className={inputClass("conclusion")}
                                            placeholder="Saisir la conclusion..."
                                        />

                                        {errorMessage("conclusion")}
                                    </div>
                                </div>
                            </section>

                            {/* BOUTONS */}
                            <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-200 pt-6 dark:border-gray-700 sm:flex-row">
                                <Link
                                    href={route("medical-records.index")}
                                    className="rounded-lg border border-gray-300 px-5 py-2.5 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
                                >
                                    Annuler
                                </Link>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing
                                        ? "Enregistrement..."
                                        : record
                                          ? "Modifier le dossier"
                                          : "Enregistrer le dossier"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
