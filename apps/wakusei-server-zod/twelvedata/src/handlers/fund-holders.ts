import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
    }),
  )
  .output(GetFundHolders200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
