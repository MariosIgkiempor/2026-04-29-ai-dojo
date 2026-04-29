<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('deals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('restaurant_id')->constrained()->cascadeOnDelete();
            $table->string('slug')->unique();
            $table->string('title');
            $table->text('description');
            $table->string('image_url');
            $table->unsignedInteger('original_price_cents');
            $table->unsignedInteger('deal_price_cents');
            $table->dateTime('available_until');
            $table->unsignedInteger('quantity_total');
            $table->unsignedInteger('quantity_remaining');
            $table->timestamps();

            $table->index(['available_until', 'quantity_remaining']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('deals');
    }
};
