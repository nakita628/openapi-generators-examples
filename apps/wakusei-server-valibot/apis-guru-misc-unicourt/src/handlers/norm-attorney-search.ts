import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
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
    v.object({
      normAttorneySearchId: v.pipe(v.string(), v.codePoints(18)),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
  )
  .output(NormAttorneySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
