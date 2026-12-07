<?php

use App\Http\Controllers\MedicalRecordController;
use App\Http\Controllers\MedicalStatisticsController;
use App\Http\Controllers\NurseSetupController;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;

Route::get('/', function () {
    if (!User::where('is_nurse', true)->exists()) {
        return redirect()->route('register');
    }

    return redirect()->route('login');
});

// Dashboard
Route::middleware('auth')->get('/dashboard', function (Request $request) {

    $user = $request->user();

    if ($user && $user->is_nurse) {
        return redirect()->route('medical-records.index');
    }

    // Déconnexion automatique des comptes non autorisés
    Auth::guard('web')->logout();

    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return redirect()->route('login');

})->name('dashboard');

// Nurse routes
Route::middleware(['auth', 'nurse'])->group(function () {

    Route::get(
        '/medical-records/{medicalRecord}/print',
        [MedicalRecordController::class, 'print']
    )->name('medical-records.print');

    Route::resource(
        'medical-records',
        MedicalRecordController::class
    )->parameters([
        'medical-records' => 'medicalRecord',
    ]);

    Route::get('/medical-statistics', [MedicalStatisticsController::class, 'index'])
        ->name('medical-statistics.index');

});

// Nurse setup
Route::get('/nurse/setup/{token}', [NurseSetupController::class, 'create'])
    ->name('nurse.setup.create');

Route::post('/nurse/setup/{token}', [NurseSetupController::class, 'store'])
    ->name('nurse.setup.store');

require __DIR__.'/auth.php';
