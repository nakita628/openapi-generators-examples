import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

const t = initTRPC.create()

export const usergroupsEnableRouter = t.router({
  postUsergroupsEnable: t.procedure
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
        .meta({ description: 'Schema for successful response from usergroups.enable method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
