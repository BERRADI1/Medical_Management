<?php

namespace App\Http\Controllers;

use App\Models\MedicalRecord;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MedicalStatisticsController extends Controller
{
    public function index(Request $request)
    {
        $year = (int) $request->input('year', now()->year);

        // Nombre total des visites
        $totalVisits = MedicalRecord::count();

        // Nombre de visites du mois actuel
        $monthlyVisits = MedicalRecord::whereYear('visit_date', now()->year)
            ->whereMonth('visit_date', now()->month)
            ->count();

        // Nombre de visites par mois
        $visitsByMonth = MedicalRecord::selectRaw('MONTH(visit_date) as month, COUNT(*) as total')
            ->whereYear('visit_date', $year)
            ->groupByRaw('MONTH(visit_date)')
            ->orderByRaw('MONTH(visit_date)')
            ->get()
            ->keyBy('month');

        $monthlyChart = collect(range(1, 12))->map(function ($month) use ($visitsByMonth) {
            return [
                'month' => $month,
                'total' => (int) ($visitsByMonth[$month]->total ?? 0),
            ];
        });

        // Nombre de visites par nature d'examen
        $visitsByExam = MedicalRecord::selectRaw('exam_type, COUNT(*) as total')
            ->whereYear('visit_date', $year)
            ->groupBy('exam_type')
            ->orderByDesc('total')
            ->get()
            ->map(fn ($item) => [
                'exam_type' => $item->exam_type,
                'total' => (int) $item->total,
            ]);

        return Inertia::render('MedicalStatistics/Index', [
            'year' => $year,
            'totalVisits' => $totalVisits,
            'monthlyVisits' => $monthlyVisits,
            'monthlyChart' => $monthlyChart,
            'visitsByExam' => $visitsByExam,
        ]);
    }
}
