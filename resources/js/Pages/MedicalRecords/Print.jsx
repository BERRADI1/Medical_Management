import { Head } from "@inertiajs/react";

const formatDate = (date) => {
    if (!date) return "................................";

    return new Date(date + "T00:00:00").toLocaleDateString("fr-FR");
};

export default function Print({ record }) {
    return (
        <>
            <Head title="Fiche d'aptitude médicale" />

            <div className="min-h-screen bg-gray-100 px-2 py-4 text-black sm:px-4 sm:py-8">
                {/* A4 DOCUMENT */}
                <div className="mx-auto w-full max-w-[800px] bg-white p-4 shadow-lg sm:p-8 md:p-10 print:max-w-none print:p-0 print:shadow-none">
                    {/* HEADER */}
                    <div className="mb-8 flex flex-col items-center justify-between gap-4 border-b pb-5 sm:flex-row sm:gap-3 print:flex-row">
                        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3 print:flex-row">
                            <img
                                src="/images/Bank.png"
                                alt="Bank Logo"
                                className="h-14 max-w-36 object-contain sm:h-16"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                            />

                            <span className="text-sm font-bold sm:text-base">
                                ÉTABLISSEMENT
                            </span>
                        </div>

                        <p className="text-center text-sm font-bold underline sm:text-base">
                            Fiche d'aptitude médicale
                        </p>
                    </div>

                    {/* TITLE */}
                    <h1 className="mb-8 text-center text-lg font-bold underline sm:mb-10 sm:text-xl">
                        Fiche d'aptitude médicale
                    </h1>

                    {/* PATIENT */}
                    <section className="mb-8">
                        <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 sm:gap-6 sm:text-base print:grid-cols-2">
                            <p>
                                <b>Prénom :</b> {record.first_name}
                            </p>

                            <p>
                                <b>Nom :</b> {record.last_name}
                            </p>

                            <p>
                                <b>Date de naissance :</b>{" "}
                                {formatDate(record.birth_date)}
                            </p>

                            <p>
                                <b>Nationalité :</b> {record.nationality || "—"}
                            </p>
                        </div>
                    </section>

                    {/* PROFESSIONAL INFORMATION */}
                    <section className="mb-8 space-y-5 text-sm sm:text-base">
                        <p>
                            <b className="underline">POSTE DE TRAVAIL :</b>{" "}
                            {record.work_position || "—"}
                        </p>

                        <p>
                            <b className="underline">DATE D'EMBAUCHE :</b>{" "}
                            {formatDate(record.hiring_date)}
                        </p>

                        <p>
                            <b className="underline">DATE DE LA VISITE :</b>{" "}
                            {formatDate(record.visit_date)}
                        </p>

                        <div>
                            <p className="mb-3 font-bold underline">
                                NATURE DE L'EXAMEN :
                            </p>

                            <p className="ml-4 break-words sm:ml-8">
                                - {record.exam_type}
                            </p>
                        </div>
                    </section>

                    {/* MEDICAL CONCLUSION */}
                    <section className="mb-8 space-y-5 text-sm sm:text-base">
                        <p className="font-bold underline">CONCLUSION :</p>

                        <p className="ml-4 break-words sm:ml-5">
                            {record.medical_result ||
                                "À compléter par le médecin"}
                        </p>

                        {record.conclusion && (
                            <p className="whitespace-pre-wrap break-words">
                                {record.conclusion}
                            </p>
                        )}

                        <div>
                            <p className="mb-2 font-bold underline">
                                À REVOIR LE :
                            </p>

                            <p>{formatDate(record.review_date)}</p>
                        </div>

                        <div>
                            <p className="mb-2 font-bold underline">DATE :</p>

                            <p>{formatDate(record.medical_date)}</p>
                        </div>
                    </section>

                    {/* DOCTOR SIGNATURE */}
                    <section className="mt-12 sm:mt-16">
                        <p className="mb-4 text-sm font-bold underline sm:text-base">
                            CACHET ET VISA DU MÉDECIN :
                        </p>

                        <div className="h-28 border border-dashed border-gray-400 sm:h-32"></div>
                    </section>

                    {/* BUTTONS */}
                    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row print:hidden">
                        <button
                            onClick={() => window.print()}
                            className="w-full rounded-lg bg-blue-700 px-6 py-3 text-sm font-medium text-white hover:bg-blue-800 sm:w-auto"
                        >
                            Imprimer / PDF
                        </button>

                        <button
                            onClick={() => window.history.back()}
                            className="w-full rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium hover:bg-gray-100 sm:w-auto"
                        >
                            Retour
                        </button>
                    </div>
                </div>
            </div>

            {/* PRINT CSS */}
            <style>{`
                @media print {
                    @page {
                        size: A4;
                        margin: 15mm;
                    }

                    html, body {
                        background: white !important;
                        margin: 0 !important;
                        padding: 0 !important;
                    }

                    body {
                        -webkit-print-color-adjust: exact;
                        print-color-adjust: exact;
                    }

                    .min-h-screen {
                        min-height: auto !important;
                        padding: 0 !important;
                    }

                    section {
                        break-inside: avoid;
                    }
                }
            `}</style>
        </>
    );
}
