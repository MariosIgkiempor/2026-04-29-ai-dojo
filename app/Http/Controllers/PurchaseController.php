<?php

namespace App\Http\Controllers;

use App\Models\Deal;
use App\Models\Purchase;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PurchaseController extends Controller
{
    public function store(Deal $deal, Request $request): RedirectResponse
    {
        $purchase = DB::transaction(function () use ($deal, $request): ?Purchase {
            $locked = Deal::whereKey($deal->id)->lockForUpdate()->first();

            if (! $locked || ! $locked->isAvailable()) {
                return null;
            }

            $locked->decrement('quantity_remaining');

            return Purchase::create([
                'user_id' => $request->user()->id,
                'deal_id' => $locked->id,
                'redemption_token' => (string) Str::uuid(),
                'status' => Purchase::STATUS_PAID,
                'price_paid_cents' => $locked->deal_price_cents,
                'paid_at' => now(),
            ]);
        });

        if (! $purchase) {
            Inertia::flash('toast', ['type' => 'error', 'message' => __('Sorry, this deal is no longer available.')]);

            return to_route('deals.index');
        }

        return to_route('receipts.show', ['purchase' => $purchase->redemption_token]);
    }

    public function show(Purchase $purchase): Response
    {
        abort_unless($purchase->user_id === Auth::id(), 403);

        $purchase->load('deal.restaurant');

        return Inertia::render('receipts/show', [
            'purchase' => [
                'id' => $purchase->id,
                'redemption_token' => $purchase->redemption_token,
                'status' => $purchase->status,
                'price_paid_cents' => $purchase->price_paid_cents,
                'paid_at' => $purchase->paid_at->toIso8601String(),
                'redeemed_at' => $purchase->redeemed_at?->toIso8601String(),
                'deal' => [
                    'title' => $purchase->deal->title,
                    'image_url' => $purchase->deal->image_url,
                    'restaurant' => [
                        'name' => $purchase->deal->restaurant->name,
                        'address' => $purchase->deal->restaurant->address,
                        'neighborhood' => $purchase->deal->restaurant->neighborhood,
                    ],
                ],
            ],
        ]);
    }

    public function redeem(Purchase $purchase): RedirectResponse
    {
        abort_unless($purchase->user_id === Auth::id(), 403);

        if ($purchase->isRedeemed()) {
            Inertia::flash('toast', ['type' => 'error', 'message' => __('This ticket has already been redeemed.')]);

            return back();
        }

        $purchase->update([
            'status' => Purchase::STATUS_REDEEMED,
            'redeemed_at' => now(),
        ]);

        return back();
    }

    public function index(Request $request): Response
    {
        $purchases = Purchase::query()
            ->where('user_id', $request->user()->id)
            ->with('deal.restaurant')
            ->orderByDesc('paid_at')
            ->get()
            ->map(fn (Purchase $purchase) => [
                'redemption_token' => $purchase->redemption_token,
                'status' => $purchase->status,
                'price_paid_cents' => $purchase->price_paid_cents,
                'paid_at' => $purchase->paid_at->toIso8601String(),
                'redeemed_at' => $purchase->redeemed_at?->toIso8601String(),
                'deal' => [
                    'title' => $purchase->deal->title,
                    'image_url' => $purchase->deal->image_url,
                    'restaurant' => [
                        'name' => $purchase->deal->restaurant->name,
                        'neighborhood' => $purchase->deal->restaurant->neighborhood,
                    ],
                ],
            ]);

        return Inertia::render('purchases/index', [
            'purchases' => $purchases,
        ]);
    }
}
