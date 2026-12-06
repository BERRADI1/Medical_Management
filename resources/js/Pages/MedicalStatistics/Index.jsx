import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";

export default function Index({
    auth,
    year,
    totalVisits,
    monthlyVisits,
    monthlyChart,
    visitsByExam,
}) {
    const months = [
        "Jan",
        "Fév",
        "Mar",
        "Avr",
        "Mai",
        "Juin",
        "Juil",
        "Août",
        "Sept",
        "Oct",
        "Nov",
        "Déc",
    ];

    const monthlyData = monthlyChart.map((item) => ({
        name: months[item.month - 1],
        visites: item.total,
    }));

    const examData = visitsByExam.map((item) => ({
        name: item.exam_type,
        value: item.total,
    }));

    const COLORS = [
        "#2563eb",
        "#16a34a",
        "#f59e0b",
        "#9333ea",
        "#ec4899",
        "#0891b2",
    ];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                    Statistiques médicales
                </h2>
            }
        >
            <Head title="Statistiques médicales" />

            <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
                {/* STATISTIQUES */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-xl bg-white p-6 shadow dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Total des visites
                        </p>
                        <h3 className="mt-2 text-3xl font-bold text-blue-600">
                            {totalVisits}
                        </h3>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow dark:bg-gray-900">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Visites ce mois
                        </p>
                        <h3 className="mt-2 text-3xl font-bold text-green-600">
                            {monthlyVisits}
                        </h3>
                    </div>
                </div>

                {/* VISITES PAR MOIS */}
                <div className="rounded-xl bg-white p-5 shadow dark:bg-gray-900 sm:p-6">
                    <h3 className="mb-5 text-lg font-bold text-gray-800 dark:text-white">
                        Nombre de visites par mois - {year}
                    </h3>

                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Bar
                                    dataKey="visites"
                                    fill="#2563eb"
                                    radius={[6, 6, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* VISITES PAR TYPE */}
                <div className="rounded-xl bg-white p-5 shadow dark:bg-gray-900 sm:p-6">
                    <h3 className="mb-5 text-lg font-bold text-gray-800 dark:text-white">
                        Visites par nature d'examen - {year}
                    </h3>

                    {examData.length > 0 ? (
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={examData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={110}
                                        label
                                    >
                                        {examData.map((entry, index) => (
                                            <Cell
                                                key={entry.name}
                                                fill={
                                                    COLORS[
                                                        index % COLORS.length
                                                    ]
                                                }
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <p className="py-10 text-center text-gray-500 dark:text-gray-400">
                            Aucune visite enregistrée pour cette année.
                        </p>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
