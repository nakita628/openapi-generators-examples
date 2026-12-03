import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, DefsTeamSchema } from '../components'

export const getAdminConversationsGetTeams = os
  .route({
    method: 'GET',
    path: '/admin.conversations.getTeams',
    tags: ['admin.conversations', 'admin'],
    description:
      'Get all the workspaces a given public or private channel is connected to within this Enterprise org.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      channel_id: type('string'),
      'cursor?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      ok: DefsOkTrueSchema,
      'response_metadata?': type({ next_cursor: 'string', '+': 'reject' }),
      team_ids: type(DefsTeamSchema).array(),
      '+': 'reject',
    }).describe('Schema for successful response of admin.conversations.getTeams'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
