import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      BankAccountID: type('string.uuid'),
      FromDate: type('string'),
      ToDate: type('string'),
      'SummaryOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(BankStatementAccountingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
