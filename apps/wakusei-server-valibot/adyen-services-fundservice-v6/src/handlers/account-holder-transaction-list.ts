import { os } from '@orpc/server'
import {
  AccountHolderTransactionListRequestSchema,
  AccountHolderTransactionListResponseSchema,
} from '../components'

export const postAccountHolderTransactionList = os
  .route({
    method: 'POST',
    path: '/accountHolderTransactionList',
    tags: ['General'],
    summary: 'Get a list of transactions',
    description:
      "Returns a list of transactions for an account holder's accounts. You can specify the accounts and transaction statuses to be included on the list. The call returns a maximum of 50 transactions for each account. To retrieve all transactions, you must make another call with the 'page' value incremented. Transactions are listed in chronological order, with the most recent transaction first.",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(AccountHolderTransactionListRequestSchema)
  .output(AccountHolderTransactionListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
