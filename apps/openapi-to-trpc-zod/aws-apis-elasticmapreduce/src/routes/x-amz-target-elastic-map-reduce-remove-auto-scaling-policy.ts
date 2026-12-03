import { initTRPC, TRPCError } from '@trpc/server'
import {
  RemoveAutoScalingPolicyInputSchema,
  RemoveAutoScalingPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceRemoveAutoScalingPolicyRouter = t.router({
  postXAmzTargetElasticMapReduceRemoveAutoScalingPolicy: t.procedure
    .input(RemoveAutoScalingPolicyInputSchema)
    .output(RemoveAutoScalingPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
