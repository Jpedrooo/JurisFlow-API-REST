<?php

namespace App\Http\Resources;

use App\Models\Processo;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

class ProcessoCollection extends ResourceCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @return array<int|string, mixed>
     */
    public function toArray(Request $request): array
    {
        // return parent::toArray($request);
        $totalProcessos = Processo::count(); 
        
        return [
            'data' => $this->collection,
            'infos' => [
                'total_users' => $totalProcessos,
            ],
        ];
    }
}
