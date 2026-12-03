import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsTeamSchema } from '../components'

const t = initTRPC.create()

export const teamInfoRouter = t.router({
  getTeamInfo: t.procedure
    .input(z.object({ token: z.string(), team: z.string().exactOptional() }))
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema, team: ObjsTeamSchema })
        .meta({ description: 'Schema for successful response from team.info method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
