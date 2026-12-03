import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserIdSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyUserGroupRouter = t.router({
  getActionModifyUserGroup: t.procedure
    .input(
      v.object({
        UserGroupId: v.string(),
        UserIdsToAdd: v.optional(v.pipe(v.array(UserIdSchema), v.minLength(1))),
        UserIdsToRemove: v.optional(v.pipe(v.array(UserIdSchema), v.minLength(1))),
        Action: v.literal('ModifyUserGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyUserGroup: t.procedure
    .input(v.object({ Action: v.literal('ModifyUserGroup'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
