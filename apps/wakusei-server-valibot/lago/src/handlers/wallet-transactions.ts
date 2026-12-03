import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['bb0a27be-51f7-4f4f-aad0-2abc80534c0f'] }),
      ),
    }),
  )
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
  .input(
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
  )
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
    }),
  )
  .output(WalletTransactionFundingsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
