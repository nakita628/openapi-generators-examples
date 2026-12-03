import { os } from '@orpc/server'
import * as z from 'zod'
import { GetProfile200ResponseSchema } from '../components'

export const getProfile = os
  .route({
    method: 'GET',
    path: '/profile',
    tags: ['fundamentals'],
    summary: 'Profile',
    description:
      "The profile endpoint provides detailed company information, including the company's name, industry, sector, CEO, and headquarters location. This data is useful for obtaining a comprehensive overview of a company's business and financial standing.",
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
  .output(GetProfile200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
