'use client';

interface Step4Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step4({ onNext, onBack }: Step4Props) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <div className="text-center">
        {/* Success Icon */}
        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        <h2 className="text-3xl font-bold text-green-600 mb-4">Done! 🎉</h2>
        <p className="text-gray-600 mb-6">Your loan is ready for disbursement</p>
        
        <div className="bg-green-50 rounded-lg p-6 mb-6 border border-green-200">
          <h3 className="font-semibold text-green-900 mb-3">Loan Approved Successfully</h3>
          <p className="text-green-800 mb-4">
            Congratulations! Your loan application has been approved and is ready for disbursement to your M-PESA account.
          </p>
        </div>

        <div className="bg-yellow-50 rounded-lg p-6 mb-6 border border-yellow-200">
          <h3 className="font-semibold text-yellow-900 mb-3">⚠️ Withdrawal Fee Required</h3>
          <div className="text-left space-y-3 text-yellow-800">
            <p>
              <strong>Important:</strong> Before we can disburse your loan, a small withdrawal fee must be paid to process the transaction.
            </p>
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Fee Details:</h4>
              <ul className="space-y-1 text-sm">
                <li>• <strong>Withdrawal Fee:</strong> KES 250</li>
                <li>• <strong>Processing Time:</strong> Immediate after fee payment</li>
                <li>• <strong>Payment Method:</strong> M-PESA Pay Bill</li>
                <li>• <strong>Business Number:</strong> 123456</li>
                <li>• <strong>Account Number:</strong> Your ID Number</li>
              </ul>
            </div>
            <p className="text-sm">
              Once the withdrawal fee is paid, your loan will be disbursed within 5-10 minutes to your M-PESA account.
            </p>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">Next Steps:</h3>
          <ol className="text-left space-y-2 text-sm text-blue-800">
            <li className="flex items-start">
              <span className="font-semibold mr-2">1.</span>
              <span>Pay the KES 250 withdrawal fee via M-PESA</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">2.</span>
              <span>Wait for payment confirmation (2-3 minutes)</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">3.</span>
              <span>Receive loan funds in your M-PESA account</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">4.</span>
              <span>Check your M-PESA for loan disbursement</span>
            </li>
          </ol>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-600">
            <strong>Need Help?</strong> If you encounter any issues with the withdrawal fee payment, please contact our customer support immediately.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <button
            onClick={onBack}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-8 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Back
          </button>
          <button
            onClick={onNext}
            className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Proceed to STK Push
          </button>
        </div>
      </div>
    </div>
  );
}
