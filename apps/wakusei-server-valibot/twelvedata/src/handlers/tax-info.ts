import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetTaxInfo200ResponseSchema } from '../components'

export const getTaxInfo = os
  .route({
    method: 'GET',
    path: '/tax_info',
    tags: ['regulatory'],
    summary: 'Tax information',
    description:
      'The tax information endpoint provides detailed tax-related data for a specified financial instrument, including applicable tax rates and relevant tax codes. This information is essential for users needing to understand the tax implications associated with trading or investing in specific instruments.',
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      isin: v.optional(v.string()),
      figi: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
    }),
  )
  .output(GetTaxInfo200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
