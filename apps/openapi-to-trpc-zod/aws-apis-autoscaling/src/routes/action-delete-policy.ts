import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeletePolicyRouter = t.router({
  getActionDeletePolicy: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
        PolicyName: z.string().min(1).max(1600),
        Action: z.literal('DeletePolicy'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePolicy: t.procedure
    .input(z.object({ Action: z.literal('DeletePolicy'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
