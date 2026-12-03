import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'q?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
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
    type({
      normJudgeSearchId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    }),
  )
  .output(NormJudgeSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
