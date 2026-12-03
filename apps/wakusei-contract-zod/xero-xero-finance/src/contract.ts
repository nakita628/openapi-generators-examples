import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BalanceSheetResponseSchema,
  BankStatementAccountingResponseSchema,
  CashValidationResponseSchema,
  CashflowResponseSchema,
  IncomeByContactResponseSchema,
  ProfitAndLossResponseSchema,
  TrialBalanceResponseSchema,
} from './components'

export const contract = {
  getCashValidation: oc
    .route({
      method: 'GET',
      path: '/CashValidation',
      tags: ['Finance'],
      summary: 'Get cash validation',
      description: 'Summarizes the total cash position for each account for an org',
      successDescription: 'Success',
    })
    .input(
      z.object({
        balanceDate: z.string().exactOptional(),
        asAtSystemDate: z.string().exactOptional(),
        beginDate: z.string().exactOptional(),
      }),
    )
    .output(z.array(CashValidationResponseSchema)),
  getFinancialStatementsBalanceSheet: oc
    .route({
      method: 'GET',
      path: '/FinancialStatements/BalanceSheet',
      tags: ['Finance'],
      summary: 'Get Balance Sheet report',
      description:
        'The balance sheet report is a standard financial report which describes the financial position of an organisation at a point in time.',
      successDescription: 'Success',
    })
    .input(z.object({ balanceDate: z.string().exactOptional() }))
    .output(BalanceSheetResponseSchema),
  getFinancialStatementsCashflow: oc
    .route({
      method: 'GET',
      path: '/FinancialStatements/Cashflow',
      tags: ['Finance'],
      summary: 'Get Cash flow report',
      description:
        'The statement of cash flows - direct method, provides the year to date changes in operating, financing and investing cash flow activities for an organisation. Cashflow statement is not available in US region at this stage.',
      successDescription: 'Success',
    })
    .input(z.object({ startDate: z.string().exactOptional(), endDate: z.string().exactOptional() }))
    .output(CashflowResponseSchema),
  getFinancialStatementsProfitAndLoss: oc
    .route({
      method: 'GET',
      path: '/FinancialStatements/ProfitAndLoss',
      tags: ['Finance'],
      summary: 'Get Profit & Loss report',
      description:
        'The profit and loss statement is a standard financial report providing detailed year to date income and expense detail for an organisation.',
      successDescription: 'Success',
    })
    .input(z.object({ startDate: z.string().exactOptional(), endDate: z.string().exactOptional() }))
    .output(ProfitAndLossResponseSchema),
  getFinancialStatementsTrialBalance: oc
    .route({
      method: 'GET',
      path: '/FinancialStatements/TrialBalance',
      tags: ['Finance'],
      summary: 'Get Trial Balance report',
      description:
        'The trial balance provides a detailed list of all accounts of an organisation at a point in time, with revenue and expense items being year to date.',
      successDescription: 'Success',
    })
    .input(z.object({ endDate: z.string().exactOptional() }))
    .output(TrialBalanceResponseSchema),
  getFinancialStatementsContactsRevenue: oc
    .route({
      method: 'GET',
      path: '/FinancialStatements/contacts/revenue',
      tags: ['Finance'],
      summary: 'Get revenue by contacts report',
      description:
        'The revenue by contact report provides a year to date profit and loss for customers and suppliers for a given organisation, including detailed contact information.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        contactIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({
            examples: [
              ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
            ],
          })
          .exactOptional(),
        includeManualJournals: z.stringbool().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
      }),
    )
    .output(IncomeByContactResponseSchema),
  getFinancialStatementsContactsExpense: oc
    .route({
      method: 'GET',
      path: '/FinancialStatements/contacts/expense',
      tags: ['Finance'],
      summary: 'Get expense by contacts report',
      description:
        'The expense by contact report provides a year to date profit and loss for customers and suppliers for a given organisation, including detailed contact information.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        contactIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({
            examples: [
              ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
            ],
          })
          .exactOptional(),
        includeManualJournals: z.stringbool().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
      }),
    )
    .output(IncomeByContactResponseSchema),
  getBankStatementsPlusStatements: oc
    .route({
      method: 'GET',
      path: '/BankStatementsPlus/statements',
      tags: ['Finance'],
      summary: 'Get Bank Statement Accounting',
      description:
        "For lenders that prefer using bank statement data as the source of truth.  We provide a data point that will allow access to customer bank statements, plus for reconciled bank transactions the matching accounting, invoice and billing data as well.  As customers reconcile bank statements to invoices and bills, this transaction detail will provide valuable insight for lender's assessment measures. ",
      successDescription: 'Success',
    })
    .input(
      z.object({
        BankAccountID: z.uuid(),
        FromDate: z.string().meta({ examples: ['2020-07-01'] }),
        ToDate: z.string().meta({ examples: ['2021-06-30'] }),
        SummaryOnly: z.stringbool().exactOptional(),
      }),
    )
    .output(BankStatementAccountingResponseSchema),
}
