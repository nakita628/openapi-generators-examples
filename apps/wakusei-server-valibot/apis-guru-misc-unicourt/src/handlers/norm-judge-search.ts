import { os } from '@orpc/server'
import * as v from 'valibot'
import { NormJudgeSearchResponseSchema } from '../components'

export const getNormJudgeSearch = os
  .route({
    method: 'GET',
    path: '/normJudgeSearch',
    tags: ['Judge Analytics API'],
    summary: 'Judge search.',
    description:
      '### All query parameters supported for this API can be found in below schema section. Schema --> NormJudgeSearchQueryObject\n',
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
  .output(NormJudgeSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNormJudgeSearchNormJudgeSearchId = os
  .route({
    method: 'GET',
    path: '/normJudgeSearch/{normJudgeSearchId}',
    tags: ['Judge Analytics API'],
    summary: 'Norm judge search results for a given normJudgeSearchId.',
    description:
      '### All query parameters supported for this API can be found in below schema section. Schema --> NormJudgeSearchQueryObject\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      normJudgeSearchId: v.pipe(v.string(), v.codePoints(18)),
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
  .output(NormJudgeSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
