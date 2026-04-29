<?php

use App\Http\Controllers\DealController;
use App\Http\Controllers\PurchaseController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::get('deals', [DealController::class, 'index'])->name('deals.index');
    Route::get('deals/{deal:slug}', [DealController::class, 'show'])->name('deals.show');
    Route::post('deals/{deal:slug}/purchase', [PurchaseController::class, 'store'])->name('deals.purchase');

    Route::get('me/purchases', [PurchaseController::class, 'index'])->name('purchases.index');
    Route::get('receipts/{purchase:redemption_token}', [PurchaseController::class, 'show'])->name('receipts.show');
    Route::post('receipts/{purchase:redemption_token}/redeem', [PurchaseController::class, 'redeem'])->name('receipts.redeem');
});

require __DIR__.'/settings.php';
