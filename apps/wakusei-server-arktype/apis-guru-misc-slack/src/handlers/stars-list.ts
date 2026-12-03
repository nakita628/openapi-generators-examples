import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsPagingSchema } from '../components'

export const getStarsList = os
  .route({
    method: 'GET',
    path: '/stars.list',
    tags: ['stars'],
    description: 'Lists stars for a user.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      'token?': type('string'),
      'count?': type('string'),
      'page?': type('string'),
      'cursor?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      items: 'unknown[]',
      ok: DefsOkTrueSchema,
      'paging?': ObjsPagingSchema,
      '+': 'reject',
    }).describe('Schema for successful response from stars.list method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
