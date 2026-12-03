import { os } from '@orpc/server'
import {
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsHoldingsGetResponseSchema,
  InvestmentsTransactionsGetRequestSchema,
  InvestmentsTransactionsGetResponseSchema,
} from '../components'

export const postInvestmentsHoldingsGet = os
  .route({
    method: 'POST',
    path: '/investments/holdings/get',
    tags: ['plaid'],
    summary: 'Get Investment holdings',
    description:
      'The `/investments/holdings/get` endpoint allows developers to receive user-authorized stock position data for `investment`-type accounts.',
  })
  .input(InvestmentsHoldingsGetRequestSchema)
  .output(InvestmentsHoldingsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvestmentsTransactionsGet = os
  .route({
    method: 'POST',
    path: '/investments/transactions/get',
    tags: ['plaid'],
    summary: 'Get investment transactions',
    description:
      'The `/investments/transactions/get` endpoint allows developers to retrieve up to 24 months of user-authorized transaction data for investment accounts.\n\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.\n\nDue to the potentially large number of investment transactions associated with an Item, results are paginated. Manipulate the count and offset parameters in conjunction with the `total_investment_transactions` response body field to fetch all available investment transactions.\n\nNote that Investments does not have a webhook to indicate when initial transaction data has loaded. Instead, if transactions data is not ready when `/investments/transactions/get` is first called, Plaid will wait for the data. For this reason, calling `/investments/transactions/get` immediately after Link may take up to one to two minutes to return.',
  })
  .input(InvestmentsTransactionsGetRequestSchema)
  .output(InvestmentsTransactionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
