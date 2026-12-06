<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MedicalRecord extends Model
{
    protected $fillable = [
        'first_name',
        'last_name',
        'nationality',
        'birth_date',
        'visit_date',
        'work_position',
        'hiring_date',
        'exam_type',
        'medical_result',
        'conclusion',
        'review_date',
        'medical_date',
    ];

    protected $casts = [
        'birth_date' => 'date',
        'visit_date' => 'date',
        'hiring_date' => 'date',
        'review_date' => 'date',
        'medical_date' => 'date',
    ];
}
