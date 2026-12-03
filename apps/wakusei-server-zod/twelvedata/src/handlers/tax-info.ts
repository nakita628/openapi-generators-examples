import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
    }),
  )
  .output(GetTaxInfo200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
