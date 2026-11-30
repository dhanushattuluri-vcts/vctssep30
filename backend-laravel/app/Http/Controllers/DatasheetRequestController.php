<?php

namespace App\Http\Controllers;

use App\Mail\DatasheetRequestMail;
use App\Models\Enquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\DB;
use Throwable;

class DatasheetRequestController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'max:150'],
            'company_name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:254'],
            'message' => ['required', 'string', 'max:9800'],
        ], [], ['full_name' => 'name', 'company_name' => 'organization name']);

        $queued = (bool) config('datasheets.queued');

        try {
            // Save the enquiry and production email jobs together. The existing
            // enquiries table remains readable in phpMyAdmin; no new table is needed.
            $enquiry = DB::transaction(function () use ($validated, $queued): Enquiry {
                $enquiry = Enquiry::create([
                    'full_name' => $validated['full_name'],
                    'company_name' => $validated['company_name'],
                    'work_email' => $validated['email'],
                    'message' => "[VCT SOM-iMX8M-PLUS datasheet request]\n\n".$validated['message'],
                ]);

                if ($queued) {
                    Mail::to(config('enquiries.recipient'))->queue(new DatasheetRequestMail($enquiry));
                    Mail::to($enquiry->work_email)->queue(new DatasheetRequestMail($enquiry, confirmation: true));
                }

                return $enquiry;
            });

            if (! $queued) {
                Mail::to(config('enquiries.recipient'))->send(new DatasheetRequestMail($enquiry));
                Mail::to($enquiry->work_email)->send(new DatasheetRequestMail($enquiry, confirmation: true));
            }
        } catch (Throwable $exception) {
            report($exception);

            return response()->json([
                'message' => 'We could not complete your request and both email confirmations. Please try again later.',
            ], 503);
        }

        return response()->json([
            'message' => $queued
                ? 'Thank you for contacting VConnecTech Systems. Our team will reach out to you soon. Your confirmation email will arrive shortly.'
                : 'Thank you for contacting VConnecTech Systems. Our team will reach out to you soon. A confirmation email has been sent to your email address.',
        ], 201);
    }
}
