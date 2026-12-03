import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

const t = initTRPC.create()

export const usergroupsUsersUpdateRouter = t.router({
  postUsergroupsUsersUpdate: t.procedure
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
        .meta({
          description: 'Schema for successful response from usergroups.users.update method',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
