import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  WalletTransactionConsumptionsPaginatedSchema,
  WalletTransactionCreateInputSchema,
  WalletTransactionFundingsPaginatedSchema,
  WalletTransactionPaymentUrlSchema,
  WalletTransactionSchema,
  WalletTransactionsSchema,
} from '../components'

export const postWalletTransactions = os
  .route({
    method: 'POST',
    path: '/wallet_transactions',
    tags: ['wallets'],
    summary: 'Top up a wallet',
    description: 'This endpoint is used to top-up an active wallet.',
    successDescription: 'Wallet transaction created',
  })
  .input(WalletTransactionCreateInputSchema)
  .output(WalletTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWalletTransactionsLagoId = os
  .route({
    method: 'GET',
    path: '/wallet_transactions/{lago_id}',
    tags: ['wallets'],
    summary: 'Retrieve a wallet transaction',
    description: 'This endpoint is used to retrieve a specific wallet transaction.',
    successDescription: 'Wallet transaction',
  })
  .input(type({ lago_id: type('string.uuid') }))
  .output(WalletTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWalletTransactionsLagoIdPaymentUrl = os
  .route({
    method: 'POST',
    path: '/wallet_transactions/{lago_id}/payment_url',
    tags: ['wallets'],
    summary: 'Generate a payment URL',
    description: 'This endpoint generates a checkout link for a specific wallet transaction.',
    successDescription: 'Payment URL has been generated',
  })
  .input(type({ lago_id: type('string.uuid') }))
  .output(WalletTransactionPaymentUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWalletTransactionsLagoIdConsumptions = os
  .route({
    method: 'GET',
    path: '/wallet_transactions/{lago_id}/consumptions',
    tags: ['wallets'],
    summary: 'List all consumptions for a wallet transaction',
    description:
      'This endpoint is used to list all consumption records for an inbound wallet transaction. It shows how the credits from this inbound transaction were consumed by outbound transactions. Only available for traceable wallets.',
    successDescription: 'Wallet transaction consumptions',
  })
  .input(
    type({
      lago_id: type('string.uuid'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(WalletTransactionConsumptionsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWalletTransactionsLagoIdFundings = os
  .route({
    method: 'GET',
    path: '/wallet_transactions/{lago_id}/fundings',
    tags: ['wallets'],
    summary: 'List all fundings for a wallet transaction',
    description:
      'This endpoint is used to list all funding records for an outbound wallet transaction. It shows which inbound transactions funded this outbound transaction. Only available for traceable wallets.',
    successDescription: 'Wallet transaction fundings',
  })
  .input(
    type({
      lago_id: type('string.uuid'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(WalletTransactionFundingsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
