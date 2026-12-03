import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(GetDirectHolders200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
