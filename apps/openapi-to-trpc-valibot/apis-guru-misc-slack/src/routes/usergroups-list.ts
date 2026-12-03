import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

const t = initTRPC.create()

export const usergroupsListRouter = t.router({
  getUsergroupsList: t.procedure
    .input(
      v.object({
        include_users: v.optional(v.boolean()),
        token: v.string(),
        include_count: v.optional(v.boolean()),
        include_disabled: v.optional(v.boolean()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, usergroups: v.array(ObjsSubteamSchema) }),
        v.description('Schema for successful response from usergroups.list method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
