<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class NurseSetupController extends Controller
{
    private function validToken(string $token)
    {
        return DB::table('nurse_setup_tokens')
            ->where('token_hash', hash('sha256', $token))
            ->whereNull('used_at')
            ->where('expires_at', '>', now())
            ->first();
    }

    public function create(string $token)
    {
        if (User::where('is_nurse', true)->exists() ||
            ! $this->validToken($token)) {
            abort(404);
        }

        return Inertia::render('Auth/NurseSetup', [
            'token' => $token,
        ]);
    }

    public function store(Request $request, string $token)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:12', 'confirmed'],
        ]);

        DB::transaction(function () use ($token, $validated) {
            $setupToken = DB::table('nurse_setup_tokens')
                ->where('token_hash', hash('sha256', $token))
                ->whereNull('used_at')
                ->where('expires_at', '>', now())
                ->lockForUpdate()
                ->first();

            if (! $setupToken || User::where('is_nurse', true)->exists()) {
                abort(404);
            }

            User::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
                'is_nurse' => true,
                'email_verified_at' => now(),
            ]);

            DB::table('nurse_setup_tokens')
                ->where('id', $setupToken->id)
                ->update([
                    'used_at' => now(),
                    'updated_at' => now(),
                ]);
        });

        return redirect()->route('login')
            ->with('status', 'Votre compte a été créé. Vous pouvez vous connecter.');
    }
}
