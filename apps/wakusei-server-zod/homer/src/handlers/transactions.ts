import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
      'filter[transaction_id]': z.string().exactOptional(),
      'filter[src_ip]': z.string().exactOptional(),
      'filter[dst_ip]': z.string().exactOptional(),
      'filter[protocol]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'filter[method]': z.string().exactOptional(),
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
