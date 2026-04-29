<?php

namespace Database\Factories;

use App\Models\Deal;
use App\Models\Purchase;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Purchase>
 */
class PurchaseFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'deal_id' => Deal::factory(),
            'redemption_token' => (string) Str::uuid(),
            'status' => Purchase::STATUS_PAID,
            'price_paid_cents' => fake()->numberBetween(800, 3000),
            'paid_at' => now(),
            'redeemed_at' => null,
        ];
    }

    public function redeemed(): static
    {
        return $this->state(fn () => [
            'status' => Purchase::STATUS_REDEEMED,
            'redeemed_at' => now(),
        ]);
    }
}
