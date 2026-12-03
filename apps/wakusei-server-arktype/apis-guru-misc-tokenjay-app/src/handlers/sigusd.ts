import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSigusdExchange = os
  .route({
    method: 'GET',
    path: '/sigusd/exchange/',
    tags: ['ageUsd'],
    summary: 'Builds ErgoPayRequest for SigUSD exchange',
  })
  .input(
    type({
      amount: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      address: type('string'),
      'checkRate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'executionFee?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSigusdExchangeAmountInfo = os
  .route({
    method: 'GET',
    path: '/sigusd/exchange/{amount}/info',
    tags: ['ageUsd'],
    summary: 'Calculates SigUSD exchange',
  })
  .input(
    type({
      amount: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSigusdPrice = os
  .route({
    method: 'GET',
    path: '/sigusd/price',
    tags: ['ageUsd'],
    summary: 'Lists price and available volume for SigmaUSD',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
