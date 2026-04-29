<?php

namespace Database\Factories;

use App\Models\Deal;
use App\Models\Restaurant;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Deal>
 */
class DealFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $original = fake()->numberBetween(1500, 4500);
        $deal = (int) ($original * fake()->randomFloat(2, 0.4, 0.7));
        $title = fake()->randomElement([
            'Pizza Margherita -50%',
            'Bowl du jour',
            "Plat du chef + dessert",
            'Burger signature',
            'Pasta carbonara',
            'Bento déjeuner',
            'Curry maison',
            'Tagine de saison',
        ]);
        $quantity = fake()->numberBetween(5, 20);

        return [
            'restaurant_id' => Restaurant::factory(),
            'slug' => Str::slug($title).'-'.Str::random(6),
            'title' => $title,
            'description' => fake()->sentence(14),
            'image_url' => 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
            'original_price_cents' => $original,
            'deal_price_cents' => $deal,
            'available_until' => now()->endOfDay(),
            'quantity_total' => $quantity,
            'quantity_remaining' => $quantity,
        ];
    }

    public function soldOut(): static
    {
        return $this->state(fn () => ['quantity_remaining' => 0]);
    }

    public function expired(): static
    {
        return $this->state(fn () => ['available_until' => now()->subHour()]);
    }
}
