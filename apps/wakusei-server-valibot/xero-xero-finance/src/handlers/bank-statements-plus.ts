import { os } from '@orpc/server'
import * as v from 'valibot'
import { BankStatementAccountingResponseSchema } from '../components'

export const getBankStatementsPlusStatements = os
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
  .output(BankStatementAccountingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
