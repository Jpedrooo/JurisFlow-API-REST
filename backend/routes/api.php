<?php

use App\Http\Controllers\AndamentoController;
use App\Http\Controllers\ProcessoControler;
use Illuminate\Support\Facades\Route;


//Route :: get('/users', [ProcessoControler::class, 'index']);
//Route :: post('/users', [ProcessoControler::class, 'store']);

Route::apiResource('/users', ProcessoControler::class);
Route::apiResource('/users.andamentos', AndamentoController::class);