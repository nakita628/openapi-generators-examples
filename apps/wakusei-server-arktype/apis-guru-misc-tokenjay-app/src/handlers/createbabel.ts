import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCreatebabelAddress = os
  .route({
    method: 'GET',
    path: '/createbabel/{address}',
    tags: ['babel-fee-new-offer-controller'],
  })
  .input(
    type({
      address: type('string'),
      tokenId: type('string'),
      ergAmount: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      tokenAmount: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
