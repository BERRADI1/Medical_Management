<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('medical_records', function (Blueprint $table) {
            $table->id();

            $table->string('first_name');
            $table->string('last_name');
            $table->string('nationality')->nullable();

            $table->date('birth_date')->nullable();
            $table->date('visit_date');

            $table->string('work_position')->nullable();
            $table->date('hiring_date')->nullable();

            $table->string('exam_type');

            $table->string('medical_result')->nullable();
            $table->text('conclusion')->nullable();

            $table->date('review_date')->nullable();
            $table->date('medical_date')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('medical_records');
    }
};
