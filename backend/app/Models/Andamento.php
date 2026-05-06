<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Andamento extends Model
{
    use HasFactory;

    // Campos permitidos para preenchimento[cite: 1]
    protected $fillable = [
        'processo_id',
        'data',
        'descricao'
    ];

    /**
     * Relacionamento: Um andamento pertence a um processo.
     */
    public function processo()
    {
        return $this->belongsTo(Processo::class);
    }
}