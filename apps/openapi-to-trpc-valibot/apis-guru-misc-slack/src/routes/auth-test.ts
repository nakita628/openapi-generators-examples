import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsBotIdSchema, DefsOkTrueSchema, DefsTeamSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const authTestRouter = t.router({
  getAuthTest: t.procedure
    .output(
      v.pipe(
        v.strictObject({
          bot_id: v.optional(DefsBotIdSchema),
          is_enterprise_install: v.optional(v.boolean()),
          ok: DefsOkTrueSchema,
          team: v.string(),
          team_id: DefsTeamSchema,
          url: v.string(),
          user: v.string(),
          user_id: DefsUserIdSchema,
        }),
        v.description('Schema for successful response auth.test method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
