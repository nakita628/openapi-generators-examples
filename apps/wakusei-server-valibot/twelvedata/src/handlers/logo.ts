import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetLogo200ResponseSchema } from '../components'

export const getLogo = os
  .route({
    method: 'GET',
    path: '/logo',
    tags: ['fundamentals'],
    summary: 'Logo',
    description:
      'The logo endpoint provides the official logo image for a specified company, cryptocurrency, or forex pair. This endpoint is useful for integrating visual branding elements into financial applications, websites, or reports, ensuring that users can easily identify and associate the correct logo with the respective financial asset.',
  })
  .input(
    v.object({
      symbol: v.string(),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
    }),
  )
  .output(GetLogo200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
