import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAddUserToGroupRouter = t.router({
  getActionAddUserToGroup: t.procedure
    .input(
      z.object({
        GroupName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        Action: z.literal('AddUserToGroup'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddUserToGroup: t.procedure
    .input(z.object({ Action: z.literal('AddUserToGroup'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
