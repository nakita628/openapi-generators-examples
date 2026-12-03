import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FrameworkSchema,
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

export const getFrameworks = os
  .route({
    method: 'GET',
    path: '/frameworks/',
    tags: ['Frameworks'],
    summary: 'List frameworks',
    successDescription: 'Framework list',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(FrameworkSchema).array().describe('Framework objects'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFrameworksId = os
  .route({
    method: 'GET',
    path: '/frameworks/{id}/',
    tags: ['Frameworks'],
    summary: 'Retrieve framework',
    successDescription: 'Framework object',
  })
  .input(type({ id: IdSchema }))
  .output(FrameworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
