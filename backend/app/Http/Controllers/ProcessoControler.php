<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProcessosRequest;
use App\Http\Requests\UpdateProcessosRequest;
use App\Models\Processo;
use Exception;
use Illuminate\Http\Request;
use PhpParser\Node\Stmt\TryCatch;
use App\Http\Resources\ProcessoCollection;

class ProcessoControler extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        
        $currentPage = $request->get('current_page') ?? 1;
        $regsPerPage = 3;

        $skip = ($currentPage - 1) * $regsPerPage;

        $processos =  Processo::skip($skip)->take($regsPerPage)->orderByDesc('id')->get();

        return new ProcessoCollection($processos);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProcessosRequest $request)
    {
        $data = ($request->validated());

        try{
            $processos =  new Processo();
            $processos->fill($data);
            $processos->save();
            return response()->json($processos->toResource(), 201);
        } catch(\Exception $ex) {
            return response()->json(['massage' => 'Falha ao inserir usuario!'], 400);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try{
            $processos =  Processo::findOrFail($id);
            return response()->json($processos->toResource(), 200);
        } catch(\Exception $ex) {
            return response()->json(['massage' => 'Falha ao buscar usuario!'], 404);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProcessosRequest $request, string $id)
    {
        $data = ($request->validated());

        try{
            $processos =  Processo::findOrFail($id);
            $processos->update($data);
            return response()->json($processos->toResource(), 200);
        } catch(\Exception $ex) {
            return response()->json(['massage' => 'Falha ao atualizar usuario!'], 400);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        

        try{
            $removed = Processo::destroy($id);
            if (!$removed){
                throw new Exception();
            }
            return response()->json(null, 204);
        } catch(\Exception $ex) {
            return response()->json(['massage' => 'Falha ao remover usuario!'], 400);
        }
    }
}
