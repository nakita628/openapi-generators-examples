import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      normPartySearchId: v.pipe(v.string(), v.codePoints(18)),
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
  .output(NormPartySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
