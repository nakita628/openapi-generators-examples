import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, DefsTeamSchema } from '../components'

const t = initTRPC.create()

export const migrationExchangeRouter = t.router({
  getMigrationExchange: t.procedure
    .input(
      v.object({
        token: v.string(),
        users: v.string(),
        team_id: v.optional(v.string()),
        to_old: v.optional(v.boolean()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({
          enterprise_id: v.string(),
          invalid_user_ids: v.optional(v.array(v.string())),
          ok: DefsOkTrueSchema,
          team_id: DefsTeamSchema,
          user_id_map: v.optional(v.any()),
        }),
        v.description('Schema for successful response from migration.exchange method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
