import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      symbol: v.optional(v.string()),
      format: v.optional(FormatMoneyMarketFundsListEnumSchema),
      delimiter: v.optional(v.optional(v.string(), ';')),
      page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
      outputsize: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '100',
        ),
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
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      dp: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
      ),
    }),
  )
  .output(GetMoneyMarketFundsWorld200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
