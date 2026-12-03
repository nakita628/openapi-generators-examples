import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      format: FormatMoneyMarketFundsListEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
    }),
  )
  .output(GetMoneyMarketFundsWorld200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
