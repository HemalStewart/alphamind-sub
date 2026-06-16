<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Tests\TestCase;

class AuthOtpTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_sends_a_login_code(): void
    {
        $response = $this->postJson('/api/auth/request-code', [
            'email' => 'student@example.com',
        ]);

        $response->assertOk()
            ->assertJson([
                'message' => 'Verification code sent.',
            ]);

        $this->assertIsArray(Cache::get('login_code:'.sha1('student@example.com')));
    }

    public function test_it_verifies_the_code_and_returns_a_session_token(): void
    {
        Cache::put('login_code:'.sha1('student@example.com'), [
            'code' => '123456',
            'expires_at' => now()->addMinutes(10)->toIso8601String(),
        ], now()->addMinutes(10));

        $response = $this->postJson('/api/auth/verify-code', [
            'email' => 'student@example.com',
            'code' => '123456',
        ]);

        $response->assertOk();
        $response->assertJsonStructure([
            'message',
            'token',
            'user' => ['id', 'name', 'email'],
        ]);

        $this->assertDatabaseHas('users', [
            'email' => 'student@example.com',
        ]);
    }
}
