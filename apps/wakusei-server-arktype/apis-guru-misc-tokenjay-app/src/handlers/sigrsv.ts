import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSigrsvExchange = os
  .route({
    method: 'GET',
    path: '/sigrsv/exchange/',
    tags: ['ageUsd'],
    summary: 'Builds ErgoPayRequest for SigRSV exchange',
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

export const getSigrsvExchangeAmountInfo = os
  .route({
    method: 'GET',
    path: '/sigrsv/exchange/{amount}/info',
    tags: ['ageUsd'],
    summary: 'Calculates SigRSV exchange',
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

export const getSigrsvPrice = os
  .route({
    method: 'GET',
    path: '/sigrsv/price',
    tags: ['ageUsd'],
    summary: 'Lists price and available volume for SigmaRSV',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
