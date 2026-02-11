'use client';

import { useState } from 'react';
import { UserFormData, ValidationErrors } from '@/types/loan';
import { validatePhoneNumber } from '@/utils/CalculationEngine';

interface Step3Props {
  formData: UserFormData;
  updateFormData: (newData: Partial<UserFormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function Step3({ formData, updateFormData, onNext, onBack }: Step3Props) {
  const [errors, setErrors] = useState<ValidationErrors>({});

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    // M-PESA Phone validation
    if (!formData.mpesaPhone.trim()) {
      newErrors.mpesaPhone = 'M-PESA phone number is required';
    } else if (!validatePhoneNumber(formData.mpesaPhone)) {
      newErrors.mpesaPhone = 'Phone must start with 07 and be 10 digits';
    }

    // Requested Amount validation
    if (!formData.requestedAmount || formData.requestedAmount < 15000) {
      newErrors.requestedAmount = 'Minimum loan amount is KES 15,000';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onNext();
    }
  };

  const handleInputChange = (field: keyof UserFormData, value: string | number) => {
    updateFormData({ [field]: value });
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Final Verification</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* M-PESA Phone Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            M-PESA Phone Number *
          </label>
          <input
            type="tel"
            value={formData.mpesaPhone}
            onChange={(e) => handleInputChange('mpesaPhone', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${
              errors.mpesaPhone ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="07XX XXX XXX"
          />
          {errors.mpesaPhone && (
            <p className="text-red-500 text-sm mt-1">{errors.mpesaPhone}</p>
          )}
          <p className="text-gray-500 text-sm mt-1">
            This is the M-PESA number where loan funds will be disbursed
          </p>
        </div>

        {/* Requested Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Requested Amount (KES) *
          </label>
          <input
            type="number"
            value={formData.requestedAmount}
            onChange={(e) => handleInputChange('requestedAmount', parseInt(e.target.value) || 0)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${
              errors.requestedAmount ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="15000"
            min="15000"
            step="1000"
          />
          {errors.requestedAmount && (
            <p className="text-red-500 text-sm mt-1">{errors.requestedAmount}</p>
          )}
          <p className="text-gray-500 text-sm mt-1">
            Minimum loan amount is KES 15,000
          </p>
        </div>

        {/* Summary Information */}
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-2">Please verify:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• The M-PESA number is registered and active</li>
            <li>• You have sufficient funds for the withdrawal fee</li>
            <li>• The requested amount meets your financial needs</li>
            <li>• You can repay the loan within the selected duration</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={onBack}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-8 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Back
          </button>
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Continue to Activation
          </button>
        </div>
      </form>
    </div>
  );
}
