<?php

use App\Http\Controllers\AuthOtpController;
use Illuminate\Support\Facades\Route;

Route::post('/auth/request-code', [AuthOtpController::class, 'requestCode']);
Route::post('/auth/verify-code', [AuthOtpController::class, 'verifyCode']);
