import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      normLawFirmSearchId: v.pipe(v.string(), v.codePoints(18)),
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
  .output(NormLawFirmSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
