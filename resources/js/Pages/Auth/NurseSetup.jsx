import GuestLayout from "@/Layouts/GuestLayout";
import { Head, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function NurseSetup({ token }) {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const submit = (e) => {
        e.preventDefault();
        post(route("nurse.setup.store", { token }));
    };

    const inputClass =
        "mt-1 block w-full rounded-md border border-gray-300 bg-white text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400";

    const labelClass = "text-sm font-medium text-gray-700 dark:text-gray-200";

    return (
        <GuestLayout>
            <Head title="Créer le compte infirmière" />

            <div className="mb-6 text-center">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    Création du compte infirmière
                </h1>

                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    Choisissez votre adresse e-mail et votre mot de passe.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <label className={labelClass}>Nom complet</label>
                    <input
                        type="text"
                        autoComplete="name"
                        className={inputClass}
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                        required
                    />
                    {errors.name && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.name}
                        </p>
                    )}
                </div>

                <div>
                    <label className={labelClass}>Adresse e-mail</label>
                    <input
                        type="email"
                        autoComplete="email"
                        className={inputClass}
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                        required
                    />
                    {errors.email && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div>
                    <label className={labelClass}>Mot de passe</label>

                    <div className="relative mt-1">
                        <input
                            type={showPassword ? "text" : "password"}
                            autoComplete="new-password"
                            className={`${inputClass} pr-12`}
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                            required
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"
                        >
                            {showPassword ? "🙈" : "👁️"}
                        </button>
                    </div>

                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        Minimum 12 caractères.
                    </p>

                    {errors.password && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.password}
                        </p>
                    )}
                </div>
                <div>
                    <label className={labelClass}>
                        Confirmer le mot de passe
                    </label>

                    <div className="relative mt-1">
                        <input
                            type={showConfirmation ? "text" : "password"}
                            autoComplete="new-password"
                            className={`${inputClass} pr-12`}
                            value={data.password_confirmation}
                            onChange={(e) =>
                                setData("password_confirmation", e.target.value)
                            }
                            required
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowConfirmation(!showConfirmation)
                            }
                            className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"
                        >
                            {showConfirmation ? "🙈" : "👁️"}
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full rounded-md bg-indigo-600 px-4 py-2 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-indigo-500 dark:hover:bg-indigo-600"
                >
                    {processing ? "Création..." : "Créer mon compte"}
                </button>
            </form>
        </GuestLayout>
    );
}
