import { os } from '@orpc/server'
import * as z from 'zod'
import { DeclinedTransactionListSchema, DeclinedTransactionSchema } from '../components'

export const getDeclinedTransactions = os
  .route({
    method: 'GET',
    path: '/declined_transactions',
    summary: 'List Declined Transactions',
    successDescription: 'Declined Transaction List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      account_id: z
        .string()
        .meta({
          description: 'Filter Declined Transactions to ones belonging to the specified Account.',
        })
        .exactOptional(),
      'created_at.after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      route_id: z
        .string()
        .meta({
          description: 'Filter Declined Transactions to those belonging to the specified route.',
        })
        .exactOptional(),
    }),
  )
  .output(DeclinedTransactionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeclinedTransactionsDeclinedTransactionId = os
  .route({
    method: 'GET',
    path: '/declined_transactions/{declined_transaction_id}',
    summary: 'Retrieve a Declined Transaction',
    successDescription: 'Declined Transaction',
  })
  .input(
    z.object({
      declined_transaction_id: z
        .string()
        .meta({ description: 'The identifier of the Declined Transaction.' }),
    }),
  )
  .output(DeclinedTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
