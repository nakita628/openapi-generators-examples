import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, DefsTeamSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsGetTeamsRouter = t.router({
  getAdminConversationsGetTeams: t.procedure
    .input(
      z.object({
        channel_id: z.string(),
        cursor: z.string().exactOptional(),
        limit: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
