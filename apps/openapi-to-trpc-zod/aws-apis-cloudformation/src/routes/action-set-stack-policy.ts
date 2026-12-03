import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetStackPolicyRouter = t.router({
  getActionSetStackPolicy: t.procedure
    .input(
      z.object({
        StackName: z.string(),
        StackPolicyBody: z.string().min(1).max(16384).exactOptional(),
        StackPolicyURL: z.string().min(1).max(1350).exactOptional(),
        Action: z.literal('SetStackPolicy'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetStackPolicy: t.procedure
    .input(z.object({ Action: z.literal('SetStackPolicy'), Version: z.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
