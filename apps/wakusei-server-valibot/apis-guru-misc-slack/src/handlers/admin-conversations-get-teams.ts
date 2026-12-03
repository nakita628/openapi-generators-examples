import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      channel_id: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({
        ok: DefsOkTrueSchema,
        response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
        team_ids: v.array(DefsTeamSchema),
      }),
      v.description('Schema for successful response of admin.conversations.getTeams'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
