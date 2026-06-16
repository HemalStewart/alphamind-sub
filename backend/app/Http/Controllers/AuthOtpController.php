<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class AuthOtpController extends Controller
{
    public function requestCode(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
        ]);

        $email = Str::lower($validated['email']);
        $code = (string) random_int(100000, 999999);

        Cache::put($this->codeCacheKey($email), [
            'code' => $code,
            'expires_at' => now()->addMinutes(10)->toIso8601String(),
        ], now()->addMinutes(10));

        Mail::raw(
            "Your Alphamind login code is {$code}. It expires in 10 minutes.",
            function ($message) use ($email): void {
                $message->to($email)->subject('Your Alphamind login code');
            }
        );

        return response()->json([
            'message' => 'Verification code sent.',
        ]);
    }

    public function verifyCode(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
            'code' => ['required', 'digits:6'],
        ]);

        $email = Str::lower($validated['email']);
        $cached = Cache::get($this->codeCacheKey($email));

        if (! is_array($cached) || ($cached['code'] ?? null) !== $validated['code']) {
            return response()->json([
                'message' => 'Invalid verification code.',
            ], 422);
        }

        Cache::forget($this->codeCacheKey($email));

        $user = User::firstOrCreate(
            ['email' => $email],
            [
                'name' => Str::headline(Str::before($email, '@')),
                'password' => Str::random(32),
                'email_verified_at' => now(),
            ]
        );

        if (! $user->email_verified_at) {
            $user->forceFill(['email_verified_at' => now()])->save();
        }

        $token = Str::random(64);
        Cache::put($this->sessionCacheKey($token), [
            'user_id' => $user->id,
            'email' => $user->email,
        ], now()->addDay());

        return response()->json([
            'message' => 'Login successful.',
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ],
        ]);
    }

    private function codeCacheKey(string $email): string
    {
        return 'login_code:'.sha1($email);
    }

    private function sessionCacheKey(string $token): string
    {
        return 'login_session:'.$token;
    }
}
