import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      normPartySearchId: type('string').narrow(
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
  .output(NormPartySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
