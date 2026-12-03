import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      channel_id: z.string(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({
        ok: DefsOkTrueSchema,
        response_metadata: z.strictObject({ next_cursor: z.string() }).exactOptional(),
        team_ids: z.array(DefsTeamSchema),
      })
      .meta({ description: 'Schema for successful response of admin.conversations.getTeams' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
