import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CallListResponseSchema,
  MessageListResponseSchema,
  QosResponseSchema,
  SearchObjectSchema,
  TransactionSessionRequestSchema,
} from '../components'

export const getTransactions = os
  .route({
    method: 'GET',
    path: '/transactions',
    tags: ['Transactions'],
    summary: 'Transaction search (simple filters)',
    successDescription: 'Transactions list',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
      'filter[transaction_id]': v.optional(v.string()),
      'filter[src_ip]': v.optional(v.string()),
      'filter[dst_ip]': v.optional(v.string()),
      'filter[protocol]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'filter[method]': v.optional(v.string()),
    }),
  )
  .output(CallListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsSearch = os
  .route({
    method: 'POST',
    path: '/transactions/search',
    tags: ['Transactions'],
    summary: 'Advanced transaction search',
    successDescription: 'Transactions list',
  })
  .input(SearchObjectSchema)
  .output(CallListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsMessages = os
  .route({
    method: 'POST',
    path: '/transactions/messages',
    tags: ['Transactions'],
    summary: 'Transaction messages',
    successDescription: 'Messages',
  })
  .input(TransactionSessionRequestSchema)
  .output(MessageListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsQos = os
  .route({
    method: 'POST',
    path: '/transactions/qos',
    tags: ['Transactions'],
    summary: 'Transaction QoS',
    successDescription: 'QoS',
  })
  .input(TransactionSessionRequestSchema)
  .output(QosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
