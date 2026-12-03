import { os } from '@orpc/server'
import {
  WalletCreateRequestSchema,
  WalletCreateResponseSchema,
  WalletGetRequestSchema,
  WalletGetResponseSchema,
  WalletListRequestSchema,
  WalletListResponseSchema,
  WalletTransactionExecuteRequestSchema,
  WalletTransactionExecuteResponseSchema,
  WalletTransactionGetRequestSchema,
  WalletTransactionGetResponseSchema,
  WalletTransactionListRequestSchema,
  WalletTransactionListResponseSchema,
} from '../components'

export const postWalletCreate = os
  .route({
    method: 'POST',
    path: '/wallet/create',
    tags: ['plaid'],
    summary: 'Create an e-wallet',
    description: 'Create an e-wallet. The response is the newly created e-wallet object.',
  })
  .input(WalletCreateRequestSchema)
  .output(WalletCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWalletGet = os
  .route({
    method: 'POST',
    path: '/wallet/get',
    tags: ['plaid'],
    summary: 'Fetch an e-wallet',
    description: 'Fetch an e-wallet. The response includes the current balance.',
  })
  .input(WalletGetRequestSchema)
  .output(WalletGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWalletList = os
  .route({
    method: 'POST',
    path: '/wallet/list',
    tags: ['plaid'],
    summary: 'Fetch a list of e-wallets',
    description: 'This endpoint lists all e-wallets in descending order of creation.',
  })
  .input(WalletListRequestSchema)
  .output(WalletListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWalletTransactionExecute = os
  .route({
    method: 'POST',
    path: '/wallet/transaction/execute',
    tags: ['plaid'],
    summary: 'Execute a transaction using an e-wallet',
    description:
      'Execute a transaction using the specified e-wallet.\nSpecify the e-wallet to debit from, the counterparty to credit to, the idempotency key to prevent duplicate transactions, the amount and reference for the transaction.\nTransactions will settle in seconds to several days, depending on the underlying payment rail.',
  })
  .input(WalletTransactionExecuteRequestSchema)
  .output(WalletTransactionExecuteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWalletTransactionGet = os
  .route({
    method: 'POST',
    path: '/wallet/transaction/get',
    tags: ['plaid'],
    summary: 'Fetch an e-wallet transaction',
    description: 'Fetch a specific e-wallet transaction',
  })
  .input(WalletTransactionGetRequestSchema)
  .output(WalletTransactionGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWalletTransactionList = os
  .route({
    method: 'POST',
    path: '/wallet/transaction/list',
    tags: ['plaid'],
    summary: 'List e-wallet transactions',
    description:
      'This endpoint lists the latest transactions of the specified e-wallet. Transactions are returned in descending order by the `created_at` time.',
  })
  .input(WalletTransactionListRequestSchema)
  .output(WalletTransactionListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
