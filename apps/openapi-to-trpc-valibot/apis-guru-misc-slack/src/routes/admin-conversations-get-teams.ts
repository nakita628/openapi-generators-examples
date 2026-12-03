import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, DefsTeamSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsGetTeamsRouter = t.router({
  getAdminConversationsGetTeams: t.procedure
    .input(
      v.object({
        channel_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
