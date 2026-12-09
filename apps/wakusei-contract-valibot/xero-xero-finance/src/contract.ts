import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        balanceDate: v.optional(v.string()),
        asAtSystemDate: v.optional(v.string()),
        beginDate: v.optional(v.string()),
      }),
    )
    .output(v.array(CashValidationResponseSchema)),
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
    .input(v.object({ balanceDate: v.optional(v.string()) }))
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
    .input(v.object({ startDate: v.optional(v.string()), endDate: v.optional(v.string()) }))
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
    .input(v.object({ startDate: v.optional(v.string()), endDate: v.optional(v.string()) }))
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
    .input(v.object({ endDate: v.optional(v.string()) }))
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
      v.object({
        contactIds: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', format: 'uuid' },
                examples: [
                  ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
                ],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.metadata({
              examples: [
                ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
              ],
            }),
          ),
        ),
        includeManualJournals: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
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
      v.object({
        contactIds: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', format: 'uuid' },
                examples: [
                  ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
                ],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.metadata({
              examples: [
                ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
              ],
            }),
          ),
        ),
        includeManualJournals: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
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
      v.object({
        BankAccountID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        FromDate: v.pipe(v.string(), v.metadata({ examples: ['2020-07-01'] })),
        ToDate: v.pipe(v.string(), v.metadata({ examples: ['2021-06-30'] })),
        SummaryOnly: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      }),
    )
    .output(BankStatementAccountingResponseSchema),
}
