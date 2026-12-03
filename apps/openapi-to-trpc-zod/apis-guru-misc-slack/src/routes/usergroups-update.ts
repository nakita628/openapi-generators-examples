import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

const t = initTRPC.create()

export const usergroupsUpdateRouter = t.router({
  postUsergroupsUpdate: t.procedure
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
        .meta({ description: 'Schema for successful response from usergroups.update method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
