import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRemoveUserFromGroupRouter = t.router({
  getActionRemoveUserFromGroup: t.procedure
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
        Action: z.literal('RemoveUserFromGroup'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveUserFromGroup: t.procedure
    .input(z.object({ Action: z.literal('RemoveUserFromGroup'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
