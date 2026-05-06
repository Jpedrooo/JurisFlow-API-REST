<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAndamentoRequest;
use App\Http\Requests\UpdateAndamentoRequest;
use App\Http\Resources\AndamentoResource;
use App\Models\Andamento;
use App\Models\Processo;
use Exception;
use Illuminate\Http\Request;

class AndamentoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request, string $userId)
    {
        try {
            $processo = Processo::findOrFail($userId);
            $andamentos = $processo->andamentos()->orderByDesc('id')->get();
            return response()->json(AndamentoResource::collection($andamentos), 200);
        } catch (\Exception $ex) {
            return response()->json(['massage' => 'Falha ao buscar andamentos!'], 404);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreAndamentoRequest $request, string $userId)
    {
        $data = $request->validated();

        try {
            $processo = Processo::findOrFail($userId);
            $andamento = new Andamento();
            $andamento->fill($data);
            $andamento->processo_id = $processo->id;
            $andamento->save();
            return response()->json(new AndamentoResource($andamento), 201);
        } catch (\Exception $ex) {
            return response()->json(['massage' => 'Falha ao inserir andamento!'], 400);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $userId, string $id)
    {
        try {
            $andamento = Andamento::where('processo_id', $userId)->findOrFail($id);
            return response()->json(new AndamentoResource($andamento), 200);
        } catch (\Exception $ex) {
            return response()->json(['massage' => 'Falha ao buscar andamento!'], 404);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateAndamentoRequest $request, string $userId, string $id)
    {
        $data = $request->validated();

        try {
            $andamento = Andamento::where('processo_id', $userId)->findOrFail($id);
            $andamento->update($data);
            return response()->json(new AndamentoResource($andamento), 200);
        } catch (\Exception $ex) {
            return response()->json(['massage' => 'Falha ao atualizar andamento!'], 400);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $userId, string $id)
    {
        try {
            $andamento = Andamento::where('processo_id', $userId)->findOrFail($id);
            $removed = $andamento->delete();
            if (!$removed) {
                throw new Exception();
            }
            return response()->json(null, 204);
        } catch (\Exception $ex) {
            return response()->json(['massage' => 'Falha ao remover andamento!'], 400);
        }
    }
}
