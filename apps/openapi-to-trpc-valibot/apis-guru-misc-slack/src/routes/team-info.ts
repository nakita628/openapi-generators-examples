import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsTeamSchema } from '../components'

const t = initTRPC.create()

export const teamInfoRouter = t.router({
  getTeamInfo: t.procedure
    .input(v.object({ token: v.string(), team: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, team: ObjsTeamSchema }),
        v.description('Schema for successful response from team.info method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
