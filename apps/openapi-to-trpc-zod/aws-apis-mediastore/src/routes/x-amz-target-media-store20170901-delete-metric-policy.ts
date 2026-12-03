import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteMetricPolicyInputSchema, DeleteMetricPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901DeleteMetricPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901DeleteMetricPolicy: t.procedure
    .input(DeleteMetricPolicyInputSchema)
    .output(DeleteMetricPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
