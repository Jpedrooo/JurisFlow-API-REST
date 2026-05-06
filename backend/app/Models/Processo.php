<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Processo extends Model
{
    use HasFactory;

    // Campos que podem ser preenchidos em massa na hora de salvar
    protected $fillable = [
        'numero_processo',
        'data_abertura',
        'descricao',
        'cliente',
        'advogado',
        'uf'
    ];

    /**
     * Relacionamento: Um processo tem muitos andamentos.
     */
    public function andamentos()
    {
        return $this->hasMany(Andamento::class);
    }
}