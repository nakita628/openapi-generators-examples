import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteUserGroupRouter = t.router({
  getActionDeleteUserGroup: t.procedure
    .input(
      v.object({
        UserGroupId: v.string(),
        Action: v.literal('DeleteUserGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteUserGroup: t.procedure
    .input(v.object({ Action: v.literal('DeleteUserGroup'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
