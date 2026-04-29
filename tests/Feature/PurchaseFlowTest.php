<?php

use App\Models\Deal;
use App\Models\Purchase;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('creates a paid purchase, decrements stock, and redirects to the receipt', function () {
    $user = User::factory()->create();
    $deal = Deal::factory()->create(['quantity_total' => 5, 'quantity_remaining' => 5]);

    $response = $this->actingAs($user)->post(route('deals.purchase', $deal->slug));

    expect(Purchase::count())->toBe(1);

    $purchase = Purchase::first();
    expect($purchase->user_id)->toBe($user->id);
    expect($purchase->deal_id)->toBe($deal->id);
    expect($purchase->status)->toBe('paid');
    expect($purchase->price_paid_cents)->toBe($deal->deal_price_cents);
    expect($purchase->redemption_token)->not->toBeEmpty();

    expect($deal->fresh()->quantity_remaining)->toBe(4);

    $response->assertRedirect(route('receipts.show', ['purchase' => $purchase->redemption_token]));
});

it('refuses to sell a sold-out deal', function () {
    $user = User::factory()->create();
    $deal = Deal::factory()->soldOut()->create();

    $this->actingAs($user)
        ->post(route('deals.purchase', $deal->slug))
        ->assertRedirect(route('deals.index'));

    expect(Purchase::count())->toBe(0);
    expect($deal->fresh()->quantity_remaining)->toBe(0);
});

it('refuses to sell an expired deal', function () {
    $user = User::factory()->create();
    $deal = Deal::factory()->expired()->create();

    $this->actingAs($user)
        ->post(route('deals.purchase', $deal->slug))
        ->assertRedirect(route('deals.index'));

    expect(Purchase::count())->toBe(0);
});

it('requires authentication to purchase', function () {
    $deal = Deal::factory()->create();

    $this->post(route('deals.purchase', $deal->slug))
        ->assertRedirect(route('login'));
});
