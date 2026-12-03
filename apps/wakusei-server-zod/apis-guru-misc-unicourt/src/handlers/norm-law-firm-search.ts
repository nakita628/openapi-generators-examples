import { os } from '@orpc/server'
import * as z from 'zod'
import { NormLawFirmSearchResponseSchema } from '../components'

export const getNormLawFirmSearch = os
  .route({
    method: 'GET',
    path: '/normLawFirmSearch',
    tags: ['Law Firm Analytics API'],
    summary: 'Law firm search.',
    description:
      '### All query parameters supported for this API can be found in below schema section. Schema --> NormLawFirmSearchQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      q: z.string().min(3).max(2000).exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(NormLawFirmSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNormLawFirmSearchNormLawFirmSearchId = os
  .route({
    method: 'GET',
    path: '/normLawFirmSearch/{normLawFirmSearchId}',
    tags: ['Law Firm Analytics API'],
    summary: 'Norm law firm search result for a given normLawFirmSearchId.',
    description:
      '### All query parameters supported for this API can be found in below schema section. Schema --> NormLawFirmSearchQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      normLawFirmSearchId: z.string().length(18),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(NormLawFirmSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
