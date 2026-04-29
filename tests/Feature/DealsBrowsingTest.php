<?php

use App\Models\Deal;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

it('lists active deals on the index page', function () {
    $user = User::factory()->create();
    $active = Deal::factory()->create(['title' => 'Active deal']);
    Deal::factory()->expired()->create(['title' => 'Expired deal']);
    Deal::factory()->soldOut()->create(['title' => 'Sold out deal']);

    $response = $this->actingAs($user)->get(route('deals.index'));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('deals/index')
        ->has('deals', 1)
        ->where('deals.0.slug', $active->slug)
    );
});

it('shows a deal detail page', function () {
    $user = User::factory()->create();
    $deal = Deal::factory()->create();

    $this->actingAs($user)
        ->get(route('deals.show', $deal->slug))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('deals/show')
            ->where('deal.slug', $deal->slug)
            ->where('deal.is_available', true)
        );
});

it('redirects unauthenticated users away from deals', function () {
    $this->get(route('deals.index'))->assertRedirect(route('login'));
});
