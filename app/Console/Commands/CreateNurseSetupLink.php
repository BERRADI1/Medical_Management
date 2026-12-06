<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CreateNurseSetupLink extends Command
{
    protected $signature = 'nurse:setup-link';

    protected $description = 'Generate a one-time nurse account setup link';

    public function handle(): int
    {
        if (User::where('is_nurse', true)->exists()) {
            $this->error('A nurse account already exists.');

            return self::FAILURE;
        }

        $token = Str::random(64);

        // Invalidate previous unused setup links.
        DB::table('nurse_setup_tokens')
            ->whereNull('used_at')
            ->delete();

        DB::table('nurse_setup_tokens')->insert([
            'token_hash' => hash('sha256', $token),
            'expires_at' => now()->addHour(),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $url = route('nurse.setup.create', ['token' => $token]);

        $this->newLine();
        $this->info('One-time setup link (valid for 1 hour):');
        $this->line($url);
        $this->newLine();

        return self::SUCCESS;
    }
}
