import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BalanceSheetResponseSchema,
  CashflowResponseSchema,
  IncomeByContactResponseSchema,
  ProfitAndLossResponseSchema,
  TrialBalanceResponseSchema,
} from '../components'

export const getFinancialStatementsBalanceSheet = os
  .route({
    method: 'GET',
    path: '/FinancialStatements/BalanceSheet',
    tags: ['Finance'],
    summary: 'Get Balance Sheet report',
    description:
      'The balance sheet report is a standard financial report which describes the financial position of an organisation at a point in time.',
    successDescription: 'Success',
  })
  .input(type({ 'balanceDate?': type('string') }))
  .output(BalanceSheetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFinancialStatementsCashflow = os
  .route({
    method: 'GET',
    path: '/FinancialStatements/Cashflow',
    tags: ['Finance'],
    summary: 'Get Cash flow report',
    description:
      'The statement of cash flows - direct method, provides the year to date changes in operating, financing and investing cash flow activities for an organisation. Cashflow statement is not available in US region at this stage.',
    successDescription: 'Success',
  })
  .input(type({ 'startDate?': type('string'), 'endDate?': type('string') }))
  .output(CashflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFinancialStatementsProfitAndLoss = os
  .route({
    method: 'GET',
    path: '/FinancialStatements/ProfitAndLoss',
    tags: ['Finance'],
    summary: 'Get Profit & Loss report',
    description:
      'The profit and loss statement is a standard financial report providing detailed year to date income and expense detail for an organisation.',
    successDescription: 'Success',
  })
  .input(type({ 'startDate?': type('string'), 'endDate?': type('string') }))
  .output(ProfitAndLossResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFinancialStatementsTrialBalance = os
  .route({
    method: 'GET',
    path: '/FinancialStatements/TrialBalance',
    tags: ['Finance'],
    summary: 'Get Trial Balance report',
    description:
      'The trial balance provides a detailed list of all accounts of an organisation at a point in time, with revenue and expense items being year to date.',
    successDescription: 'Success',
  })
  .input(type({ 'endDate?': type('string') }))
  .output(TrialBalanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFinancialStatementsContactsRevenue = os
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
    type({
      'contactIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'includeManualJournals?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'startDate?': type('string'),
      'endDate?': type('string'),
    }),
  )
  .output(IncomeByContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFinancialStatementsContactsExpense = os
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
    type({
      'contactIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'includeManualJournals?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'startDate?': type('string'),
      'endDate?': type('string'),
    }),
  )
  .output(IncomeByContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
