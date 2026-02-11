export interface UserFormData {
  firstName: string;
  middleName: string;
  lastName: string;
  phone: string;
  email: string;
  idNumber: string;
  town: string;
  outstandingLoan: string;
  loanType: string;
  duration: string;
  requestedAmount: number;
  mpesaPhone: string;
}

export interface LoanCalculation {
  interestRate: number;
  totalInterest: number;
  totalRepayment: number;
  monthlyInstallment: number;
}

export interface ValidationErrors {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  idNumber?: string;
  town?: string;
  outstandingLoan?: string;
  loanType?: string;
  duration?: string;
  requestedAmount?: string;
  mpesaPhone?: string;
}
