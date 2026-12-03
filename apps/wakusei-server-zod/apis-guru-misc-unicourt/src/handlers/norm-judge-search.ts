import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      normJudgeSearchId: z.string().length(18),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(NormJudgeSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
