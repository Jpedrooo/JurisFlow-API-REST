<?php

namespace Database\Seeders;

use App\Models\Processo;
use App\Models\Andamento;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        
        $processoMG = Processo::create([
        'numero_processo' => '12345-MG',
        'data_abertura' => '2026-05-01',
        'descricao' => 'Processo de teste em Belo Horizonte',
        'cliente' => 'João Pedro',
        'advogado' => 'Dr. Silva',
        'uf' => 'MG', 
    ]);

    Andamento::create([
        'processo_id' => $processoMG->id,
        'data' => '2026-05-02',
        'descricao' => 'Petição inicial protocolada',
    ]);

    
    $processoSP = Processo::create([
        'numero_processo' => '67890-SP',
        'data_abertura' => '2026-05-03',
        'descricao' => 'Processo de teste em São Paulo',
        'cliente' => 'Empresa X',
        'advogado' => 'Dra. Oliveira',
        'uf' => 'SP',
    ]);

    Andamento::create([
        'processo_id' => $processoSP->id,
        'data' => '2026-05-03',
        'descricao' => 'Aguardando manifestação das partes',
    ]);

    }
}
