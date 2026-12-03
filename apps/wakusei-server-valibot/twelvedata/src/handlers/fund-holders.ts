import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetFundHolders200ResponseSchema } from '../components'

export const getFundHolders = os
  .route({
    method: 'GET',
    path: '/fund_holders',
    tags: ['regulatory'],
    summary: 'Fund holders',
    description:
      "The fund holders endpoint provides detailed information about the proportion of a company's stock that is owned by mutual fund holders. It returns data on the number of shares held, the percentage of total shares outstanding, and the names of the mutual funds involved. This endpoint is useful for users looking to understand mutual fund investment in a specific company.",
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
    }),
  )
  .output(GetFundHolders200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
