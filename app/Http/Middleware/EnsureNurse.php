<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureNurse
{
    public function handle(
        Request $request,
        Closure $next
    ): Response {

        if (
            ! $request->user() ||
            ! $request->user()->is_nurse
        ) {
            abort(403, 'Accès interdit');
        }

        return $next($request);
    }
}
