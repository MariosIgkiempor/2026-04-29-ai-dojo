<?php

namespace App\Models;

use Database\Factories\DealFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable([
    'restaurant_id',
    'slug',
    'title',
    'description',
    'image_url',
    'original_price_cents',
    'deal_price_cents',
    'available_until',
    'quantity_total',
    'quantity_remaining',
])]
class Deal extends Model
{
    /** @use HasFactory<DealFactory> */
    use HasFactory;

    protected function casts(): array
    {
        return [
            'available_until' => 'datetime',
            'original_price_cents' => 'integer',
            'deal_price_cents' => 'integer',
            'quantity_total' => 'integer',
            'quantity_remaining' => 'integer',
        ];
    }

    public function restaurant(): BelongsTo
    {
        return $this->belongsTo(Restaurant::class);
    }

    public function purchases(): HasMany
    {
        return $this->hasMany(Purchase::class);
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('available_until', '>', now())
            ->where('quantity_remaining', '>', 0);
    }

    public function isAvailable(): bool
    {
        return $this->quantity_remaining > 0 && $this->available_until->isFuture();
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
