import { os } from '@orpc/server'
import { type } from 'arktype'
import { PositionSchema } from '../components'

export const getCreatorRoles = os
  .route({
    method: 'GET',
    path: '/creator-roles',
    tags: ['creator-roles'],
    summary: 'Get a list of creator positions (jobs).',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(PositionSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
