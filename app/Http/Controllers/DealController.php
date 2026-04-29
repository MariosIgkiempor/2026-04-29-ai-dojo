<?php

namespace App\Http\Controllers;

use App\Models\Deal;
use Inertia\Inertia;
use Inertia\Response;

class DealController extends Controller
{
    public function index(): Response
    {
        $deals = Deal::active()
            ->with('restaurant')
            ->orderBy('available_until')
            ->get()
            ->map(fn (Deal $deal) => [
                'id' => $deal->id,
                'slug' => $deal->slug,
                'title' => $deal->title,
                'description' => $deal->description,
                'image_url' => $deal->image_url,
                'original_price_cents' => $deal->original_price_cents,
                'deal_price_cents' => $deal->deal_price_cents,
                'available_until' => $deal->available_until->toIso8601String(),
                'quantity_remaining' => $deal->quantity_remaining,
                'quantity_total' => $deal->quantity_total,
                'restaurant' => [
                    'name' => $deal->restaurant->name,
                    'cuisine' => $deal->restaurant->cuisine,
                    'neighborhood' => $deal->restaurant->neighborhood,
                    'latitude' => $deal->restaurant->latitude,
                    'longitude' => $deal->restaurant->longitude,
                ],
            ]);

        return Inertia::render('deals/index', [
            'deals' => $deals,
        ]);
    }

    public function show(Deal $deal): Response
    {
        $deal->load('restaurant');

        return Inertia::render('deals/show', [
            'deal' => [
                'id' => $deal->id,
                'slug' => $deal->slug,
                'title' => $deal->title,
                'description' => $deal->description,
                'image_url' => $deal->image_url,
                'original_price_cents' => $deal->original_price_cents,
                'deal_price_cents' => $deal->deal_price_cents,
                'available_until' => $deal->available_until->toIso8601String(),
                'quantity_remaining' => $deal->quantity_remaining,
                'quantity_total' => $deal->quantity_total,
                'is_available' => $deal->isAvailable(),
                'restaurant' => [
                    'name' => $deal->restaurant->name,
                    'cuisine' => $deal->restaurant->cuisine,
                    'neighborhood' => $deal->restaurant->neighborhood,
                    'address' => $deal->restaurant->address,
                    'latitude' => $deal->restaurant->latitude,
                    'longitude' => $deal->restaurant->longitude,
                ],
            ],
        ]);
    }
}
