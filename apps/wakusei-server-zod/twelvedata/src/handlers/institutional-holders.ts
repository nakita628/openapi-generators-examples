import { os } from '@orpc/server'
import * as z from 'zod'
import { GetInstitutionalHolders200ResponseSchema } from '../components'

export const getInstitutionalHolders = os
  .route({
    method: 'GET',
    path: '/institutional_holders',
    tags: ['regulatory'],
    summary: 'Institutional holders',
    description:
      "The institutional holders endpoint provides detailed information on the percentage and amount of a company's stock owned by institutional investors, such as pension funds, insurance companies, and investment firms. This data is essential for understanding the influence and involvement of large entities in a company's ownership structure.",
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
  .output(GetInstitutionalHolders200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
