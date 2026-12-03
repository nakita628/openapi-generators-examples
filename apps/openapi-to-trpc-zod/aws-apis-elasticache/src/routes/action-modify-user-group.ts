import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserIdSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyUserGroupRouter = t.router({
  getActionModifyUserGroup: t.procedure
    .input(
      z.object({
        UserGroupId: z.string(),
        UserIdsToAdd: z.array(UserIdSchema).min(1).exactOptional(),
        UserIdsToRemove: z.array(UserIdSchema).min(1).exactOptional(),
        Action: z.literal('ModifyUserGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyUserGroup: t.procedure
    .input(z.object({ Action: z.literal('ModifyUserGroup'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
