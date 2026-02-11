'use client';

import { UserFormData } from '@/types/loan';

interface Step6Props {
  formData: UserFormData;
  onBack: () => void;
  onComplete: () => void;
}

export default function Step6({ formData, onBack, onComplete }: Step6Props) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <div className="text-center">
        {/* Success Icon */}
        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h2 className="text-3xl font-bold text-green-600 mb-4">Application Complete! 🎉</h2>
        
        <div className="bg-green-50 rounded-lg p-6 mb-6 border border-green-200">
          <h3 className="font-semibold text-green-900 mb-3">Thank You for Choosing Pesa Plas</h3>
          <p className="text-green-800 mb-4">
            Your loan application has been successfully submitted and processed. We appreciate your trust in our services.
          </p>
          
          <div className="bg-white rounded-lg p-4 mb-4">
            <h4 className="font-semibold text-gray-900 mb-2">Application Summary</h4>
            <div className="text-left space-y-2 text-sm">
              <p><strong>Application ID:</strong> PESA{Date.now().toString().slice(-6)}</p>
              <p><strong>Requested Amount:</strong> KES {formData.requestedAmount.toLocaleString()}</p>
              <p><strong>M-PESA Number:</strong> {formData.mpesaPhone}</p>
              <p><strong>Application Date:</strong> {new Date().toLocaleDateString()}</p>
              <p><strong>Status:</strong> <span className="text-green-600 font-semibold">Completed</span></p>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">What Happens Next?</h4>
            <ul className="text-left text-sm text-blue-800 space-y-1">
              <li>• You will receive a confirmation SMS shortly</li>
              <li>• Our team will review your application</li>
              <li>• Funds will be disbursed upon final approval</li>
              <li>• You can check your application status anytime</li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-600">
            For any questions or concerns, please contact our customer support team at support@pesaplas.co.ke or call us at 0800-123-456.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={onBack}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-8 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Back
          </button>
          <button
            onClick={onComplete}
            className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Start New Application
          </button>
        </div>
      </div>
    </div>
  );
}
