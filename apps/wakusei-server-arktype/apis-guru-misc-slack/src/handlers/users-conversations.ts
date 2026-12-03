import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const getUsersConversations = os
  .route({
    method: 'GET',
    path: '/users.conversations',
    tags: ['users'],
    description: 'List conversations the calling user may access.',
    successDescription:
      'Typical success response with only public channels. Note how `num_members` and `is_member` are not returned like typical `conversations` objects.',
  })
  .input(
    type({
      'token?': type('string'),
      'user?': type('string'),
      'types?': type('string'),
      'exclude_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
    }),
  )
  .output(
    type({
      channels: type(ObjsConversationSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      'response_metadata?': type({ next_cursor: 'string', '+': 'reject' }),
      '+': 'delete',
    }).describe(
      'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
