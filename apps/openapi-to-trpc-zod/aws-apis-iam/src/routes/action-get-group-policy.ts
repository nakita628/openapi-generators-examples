import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetGroupPolicyRouter = t.router({
  getActionGetGroupPolicy: t.procedure
    .input(
      z.object({
        GroupName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        PolicyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        Action: z.literal('GetGroupPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetGroupPolicy: t.procedure
    .input(z.object({ Action: z.literal('GetGroupPolicy'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
