export type Step = 'account-type' | 'phone' | 'otp' | 'name' | 'password' | 'success'
export type AccountType = 'personal' | 'business'

export interface FormData {
  accountType: AccountType | null
  countryCode: string
  phone: string
  firstName: string
  lastName: string
  password: string
  confirmPassword: string
}
