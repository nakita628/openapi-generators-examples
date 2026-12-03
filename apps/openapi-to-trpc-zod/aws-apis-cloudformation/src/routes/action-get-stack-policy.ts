import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetStackPolicyRouter = t.router({
  getActionGetStackPolicy: t.procedure
    .input(
      z.object({
        StackName: z.string(),
        Action: z.literal('GetStackPolicy'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetStackPolicy: t.procedure
    .input(z.object({ Action: z.literal('GetStackPolicy'), Version: z.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
