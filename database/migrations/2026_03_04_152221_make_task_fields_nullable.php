<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        //
        Schema::table('tasks', function (Blueprint $table) {
            $table->string('Responsible')->nullable()->change();
            $table->string('tool')->nullable()->change();
            $table->string('skill')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
        Schema::table('tasks', function (Blueprint $table) {
            $table->string('Responsible')->nullable(false)->change();
            $table->string('tool')->nullable(false)->change();
            $table->string('skill')->nullable(false)->change();
        });
    }
};
