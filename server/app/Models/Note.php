<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Note extends Model
{
    protected $fillable = [
        'title',
        'text',
        'category',
        'priority',
        'tags',
        'pinned',
        'done',
    ];

    protected $casts = [
        'tags' => 'array',
        'pinned' => 'boolean',
        'done' => 'boolean',
    ];

    protected $appends = ['createdAt'];

    public function getCreatedAtAttribute(): string
    {
        $date = $this->attributes['created_at'] ?? null;
        if (!$date) {
            return date('d.m.Y');
        }
        return date('d.m.Y', strtotime($date));
    }
}
