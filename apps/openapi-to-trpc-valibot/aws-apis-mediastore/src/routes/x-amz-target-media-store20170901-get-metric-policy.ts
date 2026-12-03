import { initTRPC, TRPCError } from '@trpc/server'
import { GetMetricPolicyInputSchema, GetMetricPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901GetMetricPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901GetMetricPolicy: t.procedure
    .input(GetMetricPolicyInputSchema)
    .output(GetMetricPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
