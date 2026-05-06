<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProcessoResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        // return parent::toArray($request);
         return [
        'id'              => $this->id,
        'numero_processo' => $this->numero_processo,
        'data_abertura'   => $this->data_abertura,
        'descricao'       => $this->descricao,
        'cliente'         => $this->cliente,
        'advogado'        => $this->advogado,
        'uf'              => $this->uf,
    ];
    }
}
