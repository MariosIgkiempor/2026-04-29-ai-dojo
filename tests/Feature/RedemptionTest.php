<?php

use App\Models\Deal;
use App\Models\Purchase;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('shows the receipt to the owner', function () {
    $user = User::factory()->create();
    $purchase = Purchase::factory()->for($user)->for(Deal::factory())->create();

    $this->actingAs($user)
        ->get(route('receipts.show', $purchase->redemption_token))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('receipts/show')
            ->where('purchase.status', 'paid')
        );
});

it('forbids viewing someone else\'s receipt', function () {
    $owner = User::factory()->create();
    $stranger = User::factory()->create();
    $purchase = Purchase::factory()->for($owner)->for(Deal::factory())->create();

    $this->actingAs($stranger)
        ->get(route('receipts.show', $purchase->redemption_token))
        ->assertForbidden();
});

it('marks a purchase as redeemed', function () {
    $user = User::factory()->create();
    $purchase = Purchase::factory()->for($user)->for(Deal::factory())->create();

    $this->actingAs($user)
        ->post(route('receipts.redeem', $purchase->redemption_token))
        ->assertRedirect();

    $purchase->refresh();
    expect($purchase->status)->toBe('redeemed');
    expect($purchase->redeemed_at)->not->toBeNull();
});

it('does not change redeemed_at on a double-redeem attempt', function () {
    $user = User::factory()->create();
    $purchase = Purchase::factory()
        ->for($user)
        ->for(Deal::factory())
        ->redeemed()
        ->create(['redeemed_at' => now()->subHour()]);

    $originalRedeemedAt = $purchase->redeemed_at->copy();

    $this->actingAs($user)
        ->post(route('receipts.redeem', $purchase->redemption_token))
        ->assertRedirect();

    expect($purchase->fresh()->redeemed_at->equalTo($originalRedeemedAt))->toBeTrue();
});

it('lists user purchases on the index', function () {
    $user = User::factory()->create();
    $other = User::factory()->create();

    Purchase::factory()->for($user)->for(Deal::factory())->create();
    Purchase::factory()->for($user)->for(Deal::factory())->redeemed()->create();
    Purchase::factory()->for($other)->for(Deal::factory())->create();

    $this->actingAs($user)
        ->get(route('purchases.index'))
        ->assertInertia(fn ($page) => $page
            ->component('purchases/index')
            ->has('purchases', 2)
        );
});
