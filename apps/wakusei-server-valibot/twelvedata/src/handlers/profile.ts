import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(GetProfile200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
