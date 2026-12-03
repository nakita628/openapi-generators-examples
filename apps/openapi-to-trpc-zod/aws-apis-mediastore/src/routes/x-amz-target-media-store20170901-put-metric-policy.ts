import { initTRPC, TRPCError } from '@trpc/server'
import { PutMetricPolicyInputSchema, PutMetricPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901PutMetricPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901PutMetricPolicy: t.procedure
    .input(PutMetricPolicyInputSchema)
    .output(PutMetricPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
