<?php

namespace Database\Factories;

use App\Models\Restaurant;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Restaurant>
 */
class RestaurantFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->unique()->company().' Bistro';

        return [
            'name' => $name,
            'slug' => Str::slug($name).'-'.Str::random(4),
            'cuisine' => fake()->randomElement(['Italian', 'French', 'Japanese', 'Mexican', 'Thai', 'Indian', 'Mediterranean']),
            'neighborhood' => fake()->randomElement(['Le Marais', 'Montmartre', 'Saint-Germain', 'Bastille', 'Belleville', 'Latin Quarter']),
            'address' => fake()->streetAddress(),
            'latitude' => fake()->randomFloat(7, 48.83, 48.88),
            'longitude' => fake()->randomFloat(7, 2.30, 2.40),
            'image_url' => 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
        ];
    }
}
