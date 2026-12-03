import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'from?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'to?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
      'filter[transaction_id]?': type('string'),
      'filter[src_ip]?': type('string'),
      'filter[dst_ip]?': type('string'),
      'filter[protocol]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[method]?': type('string'),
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
