<?php

namespace App\Http\Controllers;

use App\Models\MedicalRecord;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class MedicalRecordController extends Controller
{
    // READ
    public function index(Request $request)
    {
        $records = MedicalRecord::query()
            ->when($request->search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('first_name', 'like', "%{$search}%")
                        ->orWhere('last_name', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('MedicalRecords/Index', [
            'records' => $records,
            'filters' => $request->only('search'),
        ]);
    }

    // FORM CREATE
    public function create()
    {
        return Inertia::render('MedicalRecords/Form', [
            'record' => null,
            'examTypes' => $this->examTypes(),
        ]);
    }

    // CREATE
    public function store(Request $request)
    {
        $validated = $this->validateRecord($request);

        $record = MedicalRecord::create($validated);

        return redirect()->route(
            'medical-records.print',
            $record
        );
    }

    // SHOW
    public function show(MedicalRecord $medicalRecord)
    {
        return Inertia::render('MedicalRecords/Show', [
            'record' => $medicalRecord,
        ]);
    }

    // FORM EDIT
    public function edit(MedicalRecord $medicalRecord)
    {
        return Inertia::render('MedicalRecords/Form', [
            'record' => $medicalRecord,
            'examTypes' => $this->examTypes(),
        ]);
    }

    // UPDATE
    public function update(
        Request $request,
        MedicalRecord $medicalRecord
    ) {
        $validated = $this->validateRecord($request);

        $medicalRecord->update($validated);

        return redirect()->route(
            'medical-records.print',
            $medicalRecord
        );
    }

    // DELETE
    public function destroy(MedicalRecord $medicalRecord)
    {
        $medicalRecord->delete();

        return redirect()->route('medical-records.index');
    }

    // PRINT
    public function print(MedicalRecord $medicalRecord)
    {
        return Inertia::render('MedicalRecords/Print', [
            'record' => $medicalRecord,
        ]);
    }

    // VALIDATION
    private function validateRecord(Request $request)
    {
        return $request->validate([
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',

            'nationality' => 'nullable|string|max:100',
            'birth_date' => 'nullable|date',

            'visit_date' => 'required|date',

            'work_position' => 'nullable|string|max:150',
            'hiring_date' => 'nullable|date',

            'exam_type' => [
                'required',
                Rule::in($this->examTypes()),
            ],

            'medical_result' => 'nullable|in:Apte,Inapte,Apte avec restriction',

            'conclusion' => 'nullable|string|max:2000',

            'review_date' => 'nullable|date',
            'medical_date' => 'nullable|date',
        ]);
    }

    private function examTypes()
    {
        return [
            "Visite médicale d'embauche",
            'Visite médicale périodique',
            'Visite médicale de reprise',
            'Visite médicale suite à un AT',
            'Visite médicale spontanée',
        ];
    }
}
