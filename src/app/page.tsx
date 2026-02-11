'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LandingPage from '@/components/LandingPage';
import StepWrapper from '@/components/StepWrapper';
import Step1 from '@/components/steps/Step1';
import Step2 from '@/components/steps/Step2';
import Step3 from '@/components/steps/Step3';
import Step4 from '@/components/steps/Step4';
import Step5 from '@/components/steps/Step5';
import Step6 from '@/components/steps/Step6';
import { UserFormData } from '@/types/loan';

export default function Home() {
  const [currentStep, setCurrentStep] = useState<number>(0); // 0 = landing, 1-6 = funnel steps
  const [formData, setFormData] = useState<UserFormData>({
    firstName: "",
    middleName: "",
    lastName: "",
    phone: "",
    email: "",
    idNumber: "",
    town: "",
    outstandingLoan: "",
    loanType: "",
    duration: "",
    requestedAmount: 15000,
    mpesaPhone: ""
  });

  const updateFormData = (newData: Partial<UserFormData>) => {
    setFormData(prev => ({ ...prev, ...newData }));
  };

  const resetForm = () => {
    setFormData({
      firstName: "",
      middleName: "",
      lastName: "",
      phone: "",
      email: "",
      idNumber: "",
      town: "",
      outstandingLoan: "",
      loanType: "",
      duration: "",
      requestedAmount: 15000,
      mpesaPhone: ""
    });
    setCurrentStep(0); // Go back to landing page
  };

  const startApplication = () => {
    setCurrentStep(1);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1
            formData={formData}
            updateFormData={updateFormData}
            onNext={() => setCurrentStep(2)}
          />
        );
      case 2:
        return (
          <Step2
            formData={formData}
            onNext={() => setCurrentStep(3)}
            onBack={() => setCurrentStep(1)}
          />
        );
      case 3:
        return (
          <Step3
            formData={formData}
            updateFormData={updateFormData}
            onNext={() => setCurrentStep(4)}
            onBack={() => setCurrentStep(2)}
          />
        );
      case 4:
        return (
          <Step4
            onNext={() => setCurrentStep(5)}
            onBack={() => setCurrentStep(3)}
          />
        );
      case 5:
        return (
          <Step5
            formData={formData}
            onBack={() => setCurrentStep(4)}
            onComplete={() => {
              // Handle loan completion
              console.log('Loan process completed');
            }}
          />
        );
      case 6:
        return (
          <Step6
            formData={formData}
            onBack={() => setCurrentStep(5)}
            onComplete={() => {
              // Handle final completion
              console.log('Final step completed');
            }}
          />
        );
      default:
        return (
          <Step1
            formData={formData}
            updateFormData={updateFormData}
            onNext={() => setCurrentStep(2)}
          />
        );
    }
  };

  // Show landing page (step 0)
  if (currentStep === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar onApplyNow={startApplication} />
        <LandingPage onStartApplication={startApplication} />
        <Footer />
      </div>
    );
  }

  // Show loan application (steps 1-6)
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar onApplyNow={resetForm} />
      
      <main className="flex-grow flex items-center justify-center py-8 px-4">
        <div className="w-full max-w-4xl">
          <AnimatePresence mode="wait">
            <StepWrapper key={currentStep}>
              {renderStep()}
            </StepWrapper>
          </AnimatePresence>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
