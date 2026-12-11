import { useState } from "react";

import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, useForm } from "@inertiajs/react";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const submit = (e) => {
        e.preventDefault();

        post(route("register"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    const inputStyle =
        "mt-1 block w-full rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-500 focus:ring-orange-500";

    return (
        <GuestLayout>
            <Head title="Créer le compte infirmière" />

            <form onSubmit={submit} className="space-y-4">

                <div>
                    <InputLabel
                        htmlFor="name"
                        value="Nom complet"
                        className="font-semibold text-gray-900"
                    />

                    <TextInput
                        id="name"
                        name="name"
                        value={data.name}
                        className={inputStyle}
                        autoComplete="name"
                        isFocused={true}
                        onChange={(e) => setData("name", e.target.value)}
                        required
                    />

                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div>
                    <InputLabel
                        htmlFor="email"
                        value="Adresse e-mail"
                        className="font-semibold text-gray-900"
                    />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className={inputStyle}
                        autoComplete="username"
                        onChange={(e) => setData("email", e.target.value)}
                        required
                    />

                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div>
                    <InputLabel
                        htmlFor="password"
                        value="Mot de passe"
                        className="font-semibold text-gray-900"
                    />

                    <div className="relative">
                        <TextInput
                            id="password"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={data.password}
                            className={`${inputStyle} pe-12`}
                            autoComplete="new-password"
                            onChange={(e) => setData("password", e.target.value)}
                            required
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-orange-600"
                            aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                        >
                            {showPassword ? "🙈" : "👁️"}
                        </button>
                    </div>

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div>
                    <InputLabel
                        htmlFor="password_confirmation"
                        value="Confirmer le mot de passe"
                        className="font-semibold text-gray-900"
                    />

                    <div className="relative">
                        <TextInput
                            id="password_confirmation"
                            type={showConfirmation ? "text" : "password"}
                            name="password_confirmation"
                            value={data.password_confirmation}
                            className={`${inputStyle} pe-12`}
                            autoComplete="new-password"
                            onChange={(e) =>
                                setData("password_confirmation", e.target.value)
                            }
                            required
                        />

                        <button
                            type="button"
                            onClick={() => setShowConfirmation(!showConfirmation)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-orange-600"
                            aria-label={showConfirmation ? "Masquer la confirmation" : "Afficher la confirmation"}
                        >
                            {showConfirmation ? "🙈" : "👁️"}
                        </button>
                    </div>

                    <InputError
                        message={errors.password_confirmation}
                        className="mt-2"
                    />
                </div>

                <div className="flex items-center justify-end pt-2">
                    <PrimaryButton
                        className="ms-4"
                        disabled={processing}
                    >
                        {processing ? "Création..." : "Créer mon compte"}
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
