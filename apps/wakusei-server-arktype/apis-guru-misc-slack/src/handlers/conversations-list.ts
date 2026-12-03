import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const getConversationsList = os
  .route({
    method: 'GET',
    path: '/conversations.list',
    tags: ['conversations'],
    description: 'Lists all channels in a Slack team.',
    successDescription: 'Typical success response with only public channels',
  })
  .input(
    type({
      'token?': type('string'),
      'exclude_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'types?': type('string'),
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
      '+': 'reject',
    }).describe('Schema for successful response from conversations.list method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
