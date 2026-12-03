import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeTerminationPolicyTypesRouter = t.router({
  getActionDescribeTerminationPolicyTypes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeTerminationPolicyTypes'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTerminationPolicyTypes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeTerminationPolicyTypes'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
