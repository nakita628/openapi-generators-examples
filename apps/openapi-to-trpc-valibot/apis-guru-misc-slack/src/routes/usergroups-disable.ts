import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

const t = initTRPC.create()

export const usergroupsDisableRouter = t.router({
  postUsergroupsDisable: t.procedure
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
        v.description('Schema for successful response from usergroups.disable method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
