import { Head, Link } from '@inertiajs/react';

export default function Welcome({ hasNurse }) {
    const accessUrl = hasNurse ? '/login' : '/register';

    return (
        <>
            <Head title="Gestion des Dossiers Médicaux - Banque Populaire" />

            <div className="min-h-screen bg-white text-slate-800">

                {/* Navigation */}
                <header className="bg-white border-b border-orange-100">
                    <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center text-2xl font-bold">
                                +
                            </div>

                            <div>
                                <h1 className="font-bold text-orange-600">
                                    GESTION MÉDICALE
                                </h1>
                                <p className="text-xs text-slate-500">
                                    Banque Populaire
                                </p>
                            </div>
                        </div>

                        <Link
                            href={accessUrl}
                            className="hidden sm:inline-block bg-orange-500 text-white px-5 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
                        >
                            Accéder à l'application
                        </Link>
                    </div>
                </header>

                {/* Hero */}
                <main>
                    <section className="bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 text-white">
                        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 text-center">

                            <span className="inline-block bg-white/15 border border-white/30 px-4 py-2 rounded-full text-sm mb-8">
                                Espace de gestion médicale
                            </span>

                            <h2 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl mx-auto">
                                La gestion médicale,
                                <span className="block text-orange-100">
                                    simplement et efficacement.
                                </span>
                            </h2>

                            <p className="text-orange-50 text-lg max-w-2xl mx-auto mt-7 leading-relaxed">
                                Une plateforme dédiée à la gestion et au suivi
                                des dossiers médicaux des collaborateurs.
                            </p>

                            <Link
                                href={accessUrl}
                                className="inline-flex items-center gap-3 mt-10 bg-white text-orange-600 px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-orange-50 transition"
                            >
                                Accéder à l'application
                                <span>→</span>
                            </Link>

                        </div>
                    </section>

                    {/* Features */}
                    <section className="max-w-7xl mx-auto px-6 py-20">

                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-orange-600">
                                Une gestion organisée et efficace
                            </h2>

                            <p className="text-slate-500 mt-4">
                                Des outils simples pour faciliter le suivi médical.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-7">

                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-orange-100">
                                <div className="text-3xl mb-5">📁</div>
                                <h3 className="text-xl font-bold text-orange-600 mb-3">
                                    Dossiers médicaux
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    Création, consultation et gestion des dossiers médicaux.
                                </p>
                            </div>

                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-orange-100">
                                <div className="text-3xl mb-5">📊</div>
                                <h3 className="text-xl font-bold text-orange-600 mb-3">
                                    Statistiques
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    Suivi des visites médicales et consultation des statistiques.
                                </p>
                            </div>

                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-orange-100">
                                <div className="text-3xl mb-5">🔒</div>
                                <h3 className="text-xl font-bold text-orange-600 mb-3">
                                    Accès sécurisé
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    Un espace réservé au personnel autorisé.
                                </p>
                            </div>

                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="bg-orange-600 text-white py-8">
                    <div className="max-w-7xl mx-auto px-6 text-center">
                        <p className="font-semibold">
                            Gestion des Dossiers Médicaux
                        </p>

                        <p className="text-orange-100 text-sm mt-2">
                            Banque Populaire · Tous droits réservés.
                        </p>
                    </div>
                </footer>

            </div>
        </>
    );
}
