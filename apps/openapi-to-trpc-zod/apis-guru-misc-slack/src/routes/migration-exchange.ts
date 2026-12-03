import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, DefsTeamSchema } from '../components'

const t = initTRPC.create()

export const migrationExchangeRouter = t.router({
  getMigrationExchange: t.procedure
    .input(
      z.object({
        token: z.string(),
        users: z.string(),
        team_id: z.string().exactOptional(),
        to_old: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .looseObject({
          enterprise_id: z.string(),
          invalid_user_ids: z.array(z.string()).exactOptional(),
          ok: DefsOkTrueSchema,
          team_id: DefsTeamSchema,
          user_id_map: z.any().exactOptional(),
        })
        .meta({ description: 'Schema for successful response from migration.exchange method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
