import { os } from '@orpc/server'
import * as z from 'zod'
import { NormPartySearchResponseSchema } from '../components'

export const getNormPartySearch = os
  .route({
    method: 'GET',
    path: '/normPartySearch',
    tags: ['Party Analytics API'],
    summary: 'Party search.',
    description:
      '### All query parameters supported for this API can be found in below schema section. Schema --> NormPartySearchQueryObject\n',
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
  .output(NormPartySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNormPartySearchNormPartySearchId = os
  .route({
    method: 'GET',
    path: '/normPartySearch/{normPartySearchId}',
    tags: ['Party Analytics API'],
    summary: 'Norm party search results for a given normPartySearchId.',
    description:
      '### All query parameters supported for this API can be found in below schema section. Schema --> NormPartySearchQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      normPartySearchId: z.string().length(18),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(NormPartySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
