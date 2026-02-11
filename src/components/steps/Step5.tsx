'use client';

import { useState } from 'react';
import { UserFormData } from '@/types/loan';

interface Step5Props {
  formData: UserFormData;
  onBack: () => void;
  onComplete: () => void;
}

type StkStatus = 'pending' | 'processing' | 'success' | 'failed';

export default function Step5({ formData, onBack, onComplete }: Step5Props) {
  const [stkStatus, setStkStatus] = useState<StkStatus>('pending');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleGetLoan = async () => {
    setIsProcessing(true);
    setStkStatus('processing');

    // Always fail after 2 seconds as specified in requirements
    setTimeout(() => {
      setStkStatus('failed');
      setIsProcessing(false);
    }, 2000);
  };

  const handleRetry = () => {
    setStkStatus('pending');
    setIsProcessing(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <div className="text-center">
        {/* Status Icons */}
        <div className="mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-6">
          {stkStatus === 'pending' && (
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
          )}
          
          {stkStatus === 'processing' && (
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="animate-spin w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          )}
          
          {stkStatus === 'success' && (
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
          
          {stkStatus === 'failed' && (
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          )}
        </div>

        {/* Status Messages */}
        {stkStatus === 'pending' && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Get Your Loan</h2>
            <p className="text-gray-600 mb-6">
              Click the button below to initiate the STK push to your M-PESA number: <strong>{formData.mpesaPhone}</strong>
            </p>
          </>
        )}

        {stkStatus === 'processing' && (
          <>
            <h2 className="text-2xl font-bold text-blue-600 mb-4">Processing STK Push</h2>
            <p className="text-gray-600 mb-6">
              Please check your phone and enter your M-PESA PIN to complete the transaction...
            </p>
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-800">
                <strong>Don't see the STK push?</strong> Make sure your phone has network coverage and check your M-PESA messages.
              </p>
            </div>
          </>
        )}

        {stkStatus === 'success' && (
          <>
            <h2 className="text-2xl font-bold text-green-600 mb-4">STK Push Successful! 🎉</h2>
            <p className="text-gray-600 mb-6">
              Your loan has been processed successfully. You will receive the funds shortly.
            </p>
            <div className="bg-green-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-green-900 mb-3">Transaction Details</h3>
              <div className="text-left space-y-2 text-sm">
                <p><strong>Amount:</strong> KES {formData.requestedAmount.toLocaleString()}</p>
                <p><strong>M-PESA Number:</strong> {formData.mpesaPhone}</p>
                <p><strong>Reference:</strong> PESA{Date.now().toString().slice(-6)}</p>
                <p><strong>Status:</strong> <span className="text-green-600 font-semibold">Completed</span></p>
              </div>
            </div>
          </>
        )}

        {stkStatus === 'failed' && (
          <>
            <h2 className="text-2xl font-bold text-red-600 mb-4">STK Push Failed</h2>
            <p className="text-gray-600 mb-6">
              We couldn't complete the transaction. Please try again or contact support if the issue persists.
            </p>
            <div className="bg-red-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-red-900 mb-2">Possible Reasons:</h3>
              <ul className="text-left text-sm text-red-800 space-y-1">
                <li>• Insufficient funds for the transaction fee</li>
                <li>• Network connectivity issues</li>
                <li>• Incorrect M-PESA PIN entered</li>
                <li>• M-PESA service temporarily unavailable</li>
              </ul>
            </div>
          </>
        )}

        {/* Action Buttons */}
        <div className="flex justify-center gap-4">
          {stkStatus === 'pending' && (
            <>
              <button
                onClick={onBack}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-8 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Back
              </button>
              <button
                onClick={handleGetLoan}
                disabled={isProcessing}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-medium py-3 px-8 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:cursor-not-allowed"
              >
                GET Loan Now
              </button>
            </>
          )}

          {stkStatus === 'failed' && (
            <>
              <button
                onClick={onBack}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-8 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Back
              </button>
              <button
                onClick={handleRetry}
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Try Again
              </button>
            </>
          )}

          {stkStatus === 'processing' && (
            <button
              disabled
              className="bg-gray-400 text-white font-medium py-3 px-8 rounded-md cursor-not-allowed"
            >
              Processing...
            </button>
          )}

          {stkStatus === 'success' && (
            <button
              onClick={onComplete}
              className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              Finish
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
