import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      normLawFirmSearchId: type('string').narrow(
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
  .output(NormLawFirmSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
