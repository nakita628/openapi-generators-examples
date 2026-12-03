import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      normAttorneySearchId: type('string').narrow(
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
  .output(NormAttorneySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
