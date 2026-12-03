import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      BankAccountID: z.uuid(),
      FromDate: z.string().meta({ examples: ['2020-07-01'] }),
      ToDate: z.string().meta({ examples: ['2021-06-30'] }),
      SummaryOnly: z.stringbool().exactOptional(),
    }),
  )
  .output(BankStatementAccountingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
