import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetDirectHolders200ResponseSchema } from '../components'

export const getDirectHolders = os
  .route({
    method: 'GET',
    path: '/direct_holders',
    tags: ['regulatory'],
    summary: 'Direct holders',
    description:
      "The direct holders endpoint provides detailed information about the number of shares directly held by individuals or entities as recorded in a company's official share registry. This data is essential for understanding the distribution of stock ownership within a company, helping users identify major shareholders and assess shareholder concentration.",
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
  .output(GetDirectHolders200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
