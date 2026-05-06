<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateProcessosRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $processoId = $this->route()->parameter('user');
        return [
            "numero_processo" => 'required|unique:processos,numero_processo,'. $processoId,
            "data_abertura" => 'required|date', 
            "descricao" => 'required', 
            "cliente" => 'required', 
            "advogado" => 'required', 
            "uf" => 'required', 

        ];
    }
}
