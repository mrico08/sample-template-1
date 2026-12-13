<?php

use App\Http\Controllers\Api\TaskController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/health', function () {
    try {
        DB::connection()->getPdo();
        $database = 'connected';
    } catch (\Throwable $e) {
        $database = 'error: '.$e->getMessage();
    }

    return [
        'status' => 'ok',
        'app' => config('app.name'),
        'environment' => app()->environment(),
        'php' => PHP_VERSION,
        'laravel' => app()->version(),
        'database_driver' => config('database.default'),
        'database' => $database,
        'hostname' => gethostname(),
        'time' => now()->toIso8601String(),
    ];
});

Route::apiResource('tasks', TaskController::class);
