import { LoanCalculation } from '@/types/loan';

export function calculateLoan(amount: number, duration: number): LoanCalculation {
  // 7.85% monthly interest rate as specified in requirements
  const monthlyInterestRate = 0.0785;
  
  // Calculate total interest for the entire duration
  const totalInterest = amount * monthlyInterestRate * duration;
  
  // Calculate total repayment
  const totalRepayment = amount + totalInterest;
  
  // Calculate monthly installment
  const monthlyInstallment = totalRepayment / duration;

  return {
    interestRate: monthlyInterestRate,
    totalInterest,
    totalRepayment,
    monthlyInstallment
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES"
  }).format(amount);
}

export function validatePhoneNumber(phone: string): boolean {
  const phoneRegex = /^07\d{8}$/;
  return phoneRegex.test(phone);
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validateIdNumber(idNumber: string): boolean {
  return idNumber.trim().length > 5;
}
