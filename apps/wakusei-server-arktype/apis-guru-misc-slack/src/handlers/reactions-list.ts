import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsPagingSchema, ObjsResponseMetadataSchema } from '../components'

export const getReactionsList = os
  .route({
    method: 'GET',
    path: '/reactions.list',
    tags: ['reactions'],
    description: 'Lists reactions made by a user.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      token: type('string'),
      'user?': type('string'),
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
      'response_metadata?': ObjsResponseMetadataSchema,
      '+': 'reject',
    }).describe('Schema for successful response from reactions.list method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
