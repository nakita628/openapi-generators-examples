import { type } from 'arktype'

export const AddanaccountHolderRequestSchema = type({ claims: type({ email: 'string' }) })

export type AddanaccountHolderRequestSchema = typeof AddanaccountHolderRequestSchema.infer

export const ChangeInvoiceRequestSchema = type({
  observation: 'string',
  paymentLink: 'string',
  status: 'string',
})

export type ChangeInvoiceRequestSchema = typeof ChangeInvoiceRequestSchema.infer

export const ChangecreditlimitofanAccountRequestSchema = type({
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ChangecreditlimitofanAccountRequestSchema =
  typeof ChangecreditlimitofanAccountRequestSchema.infer

export const ChangetoleranceofanaccountRequestSchema = type({ value: 'number' })

export type ChangetoleranceofanaccountRequestSchema =
  typeof ChangetoleranceofanaccountRequestSchema.infer

export const ClaimsSchema = type({ email: 'string' })

export type ClaimsSchema = typeof ClaimsSchema.infer

export const CloseanAccountRequestSchema = type({
  document: 'string',
  documentType: 'string',
  email: 'string',
})

export type CloseanAccountRequestSchema = typeof CloseanAccountRequestSchema.infer

export const CreateaPreAuthorizationRequestSchema = type({
  expirationDate: 'string',
  installments: 'string',
  settle: 'boolean',
  value: 'string',
})

export type CreateaPreAuthorizationRequestSchema = typeof CreateaPreAuthorizationRequestSchema.infer

export const CreateaPreAuthorizationUsingidRequestSchema = type({
  expirationDate: 'string',
  installments: 'string',
  settle: 'boolean',
  value: 'string',
})

export type CreateaPreAuthorizationUsingidRequestSchema =
  typeof CreateaPreAuthorizationUsingidRequestSchema.infer

export const CreateorUpdateSettlementRequestSchema = type({ value: 'string' })

export type CreateorUpdateSettlementRequestSchema =
  typeof CreateorUpdateSettlementRequestSchema.infer

export const CreateorchangestoreconfigurationRequestSchema = type({
  automaticCheckingAccountCreationEnabled: 'boolean',
  dailyInterestRate: 'string',
  defaultCreditValue: 'string',
  invoicePostponementLimit: 'string',
  maxPostponementDays: 'string',
  maxPreAuthorizationGrowthRate: 'string',
  myCreditsEnabled: 'boolean',
  postponementEnabled: 'boolean',
  taxRate: 'string',
  toleranceEnabled: 'boolean',
})

export type CreateorchangestoreconfigurationRequestSchema =
  typeof CreateorchangestoreconfigurationRequestSchema.infer

export const DatumSchema = type({
  checkingAccountId: 'string',
  createdAt: 'string',
  description: 'string',
  dueDate: 'string',
  id: 'string',
  observation: 'string | null',
  originalDueDate: 'string',
  paymentLink: 'string | null',
  status: 'string',
  updatedAt: 'string',
  value: 'number',
})

export type DatumSchema = typeof DatumSchema.infer

export const Datum1Schema = type({
  checkingAccountId: 'string',
  createdAt: 'string',
  description: 'string',
  dueDate: 'string',
  id: 'string',
  observation: 'string',
  originalDueDate: 'string',
  paymentLink: 'string',
  status: 'string',
  updatedAt: 'string',
  value: 'number',
})

export type Datum1Schema = typeof Datum1Schema.infer

export const Datum2Schema = type({
  account: 'string',
  balance: 'number',
  creditLimit: 'number',
  description: 'string',
  document: 'string',
  documentType: 'string',
  email: 'string',
  lastUpdate: 'string',
})

export type Datum2Schema = typeof Datum2Schema.infer

export const DecreasebalanceofanaccountRequestSchema = type({ value: 'string' })

export type DecreasebalanceofanaccountRequestSchema =
  typeof DecreasebalanceofanaccountRequestSchema.infer

export const GetaccountSchema = type({
  account: 'string',
  balance: 'number',
  creditLimit: 'number',
  description: 'string',
  email: 'string',
  lastUpdate: 'string',
})

export type GetaccountSchema = typeof GetaccountSchema.infer

export const GetinvoicesfromacheckingaccountSchema = type({
  data: type(
    type({
      checkingAccountId: 'string',
      createdAt: 'string',
      description: 'string',
      dueDate: 'string',
      id: 'string',
      observation: 'string',
      originalDueDate: 'string',
      paymentLink: 'string',
      status: 'string',
      updatedAt: 'string',
      value: 'number',
    }),
  )
    .array()
    .describe(''),
  summary: type({
    count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    total: 'number',
  }),
})

export type GetinvoicesfromacheckingaccountSchema =
  typeof GetinvoicesfromacheckingaccountSchema.infer

export const IncreasebalanceofanaccountRequestSchema = type({ value: 'string' })

export type IncreasebalanceofanaccountRequestSchema =
  typeof IncreasebalanceofanaccountRequestSchema.infer

export const MarkaninvoiceasPaidRequestSchema = type({ value: 'string' })

export type MarkaninvoiceasPaidRequestSchema = typeof MarkaninvoiceasPaidRequestSchema.infer

export const OpenanAccountRequestSchema = type({
  creditLimit: 'string',
  description: 'string',
  document: 'string',
  documentType: 'string',
  email: 'string',
  tolerance: 'string',
})

export type OpenanAccountRequestSchema = typeof OpenanAccountRequestSchema.infer

export const OpenorChangeAccountRequestSchema = type({ creditLimit: 'string', email: 'string' })

export type OpenorChangeAccountRequestSchema = typeof OpenorChangeAccountRequestSchema.infer

export const PaidinvoicesSchema = type({
  data: type(
    type({
      checkingAccountId: 'string',
      createdAt: 'string',
      description: 'string',
      dueDate: 'string',
      id: 'string',
      observation: 'string | null',
      originalDueDate: 'string',
      paymentLink: 'string | null',
      status: 'string',
      updatedAt: 'string',
      value: 'number',
    }),
  )
    .array()
    .describe(''),
  summary: type({
    count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    total: 'number',
  }),
})

export type PaidinvoicesSchema = typeof PaidinvoicesSchema.infer

export const PartialorTotalRefundaSettlementRequestSchema = type({ value: 'string' })

export type PartialorTotalRefundaSettlementRequestSchema =
  typeof PartialorTotalRefundaSettlementRequestSchema.infer

export const PostponeaninvoiceRequestSchema = type({ dueDays: 'string' })

export type PostponeaninvoiceRequestSchema = typeof PostponeaninvoiceRequestSchema.infer

export const RetrievedinvoiceSchema = type({
  checkingAccountId: 'string',
  createdAt: 'string',
  description: 'string',
  dueDate: 'string',
  id: 'string',
  observation: 'string',
  originalDueDate: 'string',
  paymentLink: 'string',
  status: 'string',
  updatedAt: 'string',
  value: 'number',
})

export type RetrievedinvoiceSchema = typeof RetrievedinvoiceSchema.infer

export const SavestoreconfigSchema = type({
  dailyInterestRate: 'number',
  invoicePostponementLimit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  taxRate: 'number',
  tolerancePercent: 'number',
})

export type SavestoreconfigSchema = typeof SavestoreconfigSchema.infer

export const SearchaccountsSchema = type({
  data: type(
    type({
      account: 'string',
      balance: 'number',
      creditLimit: 'number',
      description: 'string',
      document: 'string',
      documentType: 'string',
      email: 'string',
      lastUpdate: 'string',
    }),
  )
    .array()
    .describe(''),
  summary: type({ count: 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
})

export type SearchaccountsSchema = typeof SearchaccountsSchema.infer

export const SearchcheckingaccountsSchema = type({
  data: type(
    type({
      account: 'string',
      balance: 'number',
      creditLimit: 'number',
      description: 'string',
      document: 'string',
      documentType: 'string',
      email: 'string',
      lastUpdate: 'string',
    }),
  )
    .array()
    .describe(''),
  summary: type({ count: 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
})

export type SearchcheckingaccountsSchema = typeof SearchcheckingaccountsSchema.infer

export const StatementsSchema = type({
  currentBalance: 'number',
  intervalBalance: 'number',
  previousBalance: 'number',
  statements: type(type({ date: 'string', description: 'string', value: 'number' }))
    .array()
    .describe(''),
})

export type StatementsSchema = typeof StatementsSchema.infer

export const Statements1Schema = type({ date: 'string', description: 'string', value: 'number' })

export type Statements1Schema = typeof Statements1Schema.infer

export const StoreconfigSchema = type({
  dailyInterestRate: 'number',
  invoicePostponementLimit: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  taxRate: 'number',
  tolerancePercent: 'number',
})

export type StoreconfigSchema = typeof StoreconfigSchema.infer

export const SummarySchema = type({
  count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  total: 'number',
})

export type SummarySchema = typeof SummarySchema.infer

export const Summary2Schema = type({
  count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Summary2Schema = typeof Summary2Schema.infer

export const ThisoperationSchema = type({ id: 'string', value: 'number' })

export type ThisoperationSchema = typeof ThisoperationSchema.infer

export const UpdateemailanddescriptionofaaccountRequestSchema = type({
  description: 'string',
  email: 'string',
})

export type UpdateemailanddescriptionofaaccountRequestSchema =
  typeof UpdateemailanddescriptionofaaccountRequestSchema.infer
