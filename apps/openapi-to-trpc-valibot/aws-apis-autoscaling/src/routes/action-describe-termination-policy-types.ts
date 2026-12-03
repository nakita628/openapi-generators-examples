import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeTerminationPolicyTypesRouter = t.router({
  getActionDescribeTerminationPolicyTypes: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeTerminationPolicyTypes'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTerminationPolicyTypes: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeTerminationPolicyTypes'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
