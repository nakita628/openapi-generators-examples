import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const usergroupsUsersListRouter = t.router({
  getUsergroupsUsersList: t.procedure
    .input(
      v.object({
        token: v.string(),
        include_disabled: v.optional(v.boolean()),
        usergroup: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, users: v.array(DefsUserIdSchema) }),
        v.description('Schema for successful response from usergroups.users.list method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
