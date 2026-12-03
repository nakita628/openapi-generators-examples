import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FormatMoneyMarketFundsListEnumSchema,
  GetMoneyMarketFundsList200ResponseSchema,
  GetMoneyMarketFundsWorld200ResponseSchema,
} from '../components'

export const getMoneyMarketFundsList = os
  .route({
    method: 'GET',
    path: '/money_market_funds/list',
    tags: ['money_market_funds'],
    summary: 'MMFs directory',
    description:
      'The money market funds directory endpoint provides a list of money market funds, sorted in descending order by their total fund size. This endpoint is useful for retrieving an organized overview of available money market funds.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'format?': FormatMoneyMarketFundsListEnumSchema,
      'delimiter?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetMoneyMarketFundsList200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoneyMarketFundsWorld = os
  .route({
    method: 'GET',
    path: '/money_market_funds/world',
    tags: ['money_market_funds'],
    summary: 'MMF full data',
    description:
      'The money market fund full data endpoint provides detailed information about a global money market fund. It returns a comprehensive snapshot of the fund, including its identity, screener metrics (fund size, liquidity, weighted average maturity), yields, key facts, risk indicator, and key risks. This endpoint is essential for users seeking in-depth insights into a specific money market fund.',
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetMoneyMarketFundsWorld200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
