import { os } from '@orpc/server'
import { type } from 'arktype'
import { MagazinesQueryOrderbySchema, MagazinesSchema, SearchQuerySortSchema } from '../components'

export const getMagazines = os
  .route({
    method: 'GET',
    path: '/magazines',
    tags: ['magazines'],
    successDescription: 'Returns magazines collection',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': type('string'),
      'order_by?': MagazinesQueryOrderbySchema,
      'sort?': SearchQuerySortSchema,
      'letter?': type('string'),
    }),
  )
  .output(MagazinesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
