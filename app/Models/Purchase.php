<?php

namespace App\Models;

use Database\Factories\PurchaseFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'user_id',
    'deal_id',
    'redemption_token',
    'status',
    'price_paid_cents',
    'paid_at',
    'redeemed_at',
])]
class Purchase extends Model
{
    /** @use HasFactory<PurchaseFactory> */
    use HasFactory;

    public const STATUS_PAID = 'paid';

    public const STATUS_REDEEMED = 'redeemed';

    protected function casts(): array
    {
        return [
            'paid_at' => 'datetime',
            'redeemed_at' => 'datetime',
            'price_paid_cents' => 'integer',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function deal(): BelongsTo
    {
        return $this->belongsTo(Deal::class);
    }

    public function isRedeemed(): bool
    {
        return $this->status === self::STATUS_REDEEMED;
    }

    public function getRouteKeyName(): string
    {
        return 'redemption_token';
    }
}
