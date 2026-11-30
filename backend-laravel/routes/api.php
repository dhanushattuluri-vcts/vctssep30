<?php

use App\Http\Controllers\EnquiryController;
use App\Http\Controllers\DatasheetRequestController;
use Illuminate\Support\Facades\Route;

Route::post('/enquiries', [EnquiryController::class, 'store'])->middleware('throttle:5,1');
Route::post('/datasheet-requests', [DatasheetRequestController::class, 'store'])->middleware('throttle:5,1');
