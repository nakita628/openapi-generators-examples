import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsResponseMetadataSchema, ObjsUserSchema } from '../components'

export const getUsersList = os
  .route({
    method: 'GET',
    path: '/users.list',
    tags: ['users'],
    description: 'Lists all users in a Slack team.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      'token?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
      'include_locale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      cache_ts: 'number.integer',
      members: type(type(ObjsUserSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      'response_metadata?': ObjsResponseMetadataSchema,
      '+': 'reject',
    }).describe('Schema for successful response from users.list method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
