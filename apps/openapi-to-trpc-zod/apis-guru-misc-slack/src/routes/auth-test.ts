import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsBotIdSchema, DefsOkTrueSchema, DefsTeamSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const authTestRouter = t.router({
  getAuthTest: t.procedure
    .output(
      z
        .strictObject({
          bot_id: DefsBotIdSchema.exactOptional(),
          is_enterprise_install: z.boolean().exactOptional(),
          ok: DefsOkTrueSchema,
          team: z.string(),
          team_id: DefsTeamSchema,
          url: z.string(),
          user: z.string(),
          user_id: DefsUserIdSchema,
        })
        .meta({ description: 'Schema for successful response auth.test method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
