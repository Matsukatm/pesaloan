'use client';

import { UserFormData } from '@/types/loan';
import { calculateLoan, formatCurrency } from '@/utils/CalculationEngine';

interface Step2Props {
  formData: UserFormData;
  onNext: () => void;
  onBack: () => void;
}

export default function Step2({ formData, onNext, onBack }: Step2Props) {
  // Calculate loan details
  const duration = parseInt(formData.duration) || 1;
  const loanAmount = 15000; // Default amount, will be updated in Step 3
  const loanCalculation = calculateLoan(loanAmount, duration);

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-green-600 mb-2">Congratulations! 🎉</h2>
        <p className="text-gray-600">You qualify for a loan based on your information</p>
      </div>

      {/* Personal Details Summary */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Personal Details</h3>
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Full Name</p>
              <p className="font-medium text-gray-900">
                {formData.firstName} {formData.middleName} {formData.lastName}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Phone Number</p>
              <p className="font-medium text-gray-900">{formData.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email Address</p>
              <p className="font-medium text-gray-900">{formData.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">ID Number</p>
              <p className="font-medium text-gray-900">{formData.idNumber}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Town</p>
              <p className="font-medium text-gray-900">{formData.town}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Outstanding Loan</p>
              <p className="font-medium text-gray-900 capitalize">{formData.outstandingLoan}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Loan Breakdown */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Loan Breakdown</h3>
        <div className="bg-green-50 rounded-lg p-6 border border-green-200">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Loan Amount:</span>
              <span className="font-semibold text-gray-900">{formatCurrency(loanAmount)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Interest Rate:</span>
              <span className="font-semibold text-gray-900">{(loanCalculation.interestRate * 100).toFixed(0)}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Duration:</span>
              <span className="font-semibold text-gray-900">{duration} month(s)</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Interest:</span>
              <span className="font-semibold text-gray-900">{formatCurrency(loanCalculation.totalInterest)}</span>
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-900">Total Repayment:</span>
                <span className="text-lg font-bold text-green-600">{formatCurrency(loanCalculation.totalRepayment)}</span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-gray-600">Monthly Installment:</span>
                <span className="font-semibold text-gray-900">{formatCurrency(loanCalculation.monthlyInstallment)}</span>
              </div>
            </div>
          </div>
        </div>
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
          Continue
        </button>
      </div>
    </div>
  );
}
