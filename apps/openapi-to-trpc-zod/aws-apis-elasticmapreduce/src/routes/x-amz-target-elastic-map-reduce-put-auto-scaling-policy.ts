import { initTRPC, TRPCError } from '@trpc/server'
import { PutAutoScalingPolicyInputSchema, PutAutoScalingPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReducePutAutoScalingPolicyRouter = t.router({
  postXAmzTargetElasticMapReducePutAutoScalingPolicy: t.procedure
    .input(PutAutoScalingPolicyInputSchema)
    .output(PutAutoScalingPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
