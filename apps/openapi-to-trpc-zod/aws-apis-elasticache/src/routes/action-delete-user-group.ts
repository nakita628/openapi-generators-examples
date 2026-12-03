import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteUserGroupRouter = t.router({
  getActionDeleteUserGroup: t.procedure
    .input(
      z.object({
        UserGroupId: z.string(),
        Action: z.literal('DeleteUserGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteUserGroup: t.procedure
    .input(z.object({ Action: z.literal('DeleteUserGroup'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
