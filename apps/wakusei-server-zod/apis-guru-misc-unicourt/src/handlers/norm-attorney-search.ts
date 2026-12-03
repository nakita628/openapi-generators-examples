import { os } from '@orpc/server'
import * as z from 'zod'
import { NormAttorneySearchResponseSchema } from '../components'

export const getNormAttorneySearch = os
  .route({
    method: 'GET',
    path: '/normAttorneySearch',
    tags: ['Attorney Analytics API'],
    summary: 'Attorney search.',
    description:
      '### All query parameters supported for this API can be found in below schema section. Schema --> NormAttorneySearchQueryObject\n',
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
  .output(NormAttorneySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNormAttorneySearchNormAttorneySearchId = os
  .route({
    method: 'GET',
    path: '/normAttorneySearch/{normAttorneySearchId}',
    tags: ['Attorney Analytics API'],
    summary: 'Norm attorney search results for a given normAttorneySearchId.',
    description:
      '### All query parameters supported for this API can be found in below schema section. Schema --> NormAttorneySearchQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      normAttorneySearchId: z.string().length(18),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(NormAttorneySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
