import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(GetInstitutionalHolders200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
