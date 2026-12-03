import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetManagedScalingPolicyInputSchema,
  GetManagedScalingPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceGetManagedScalingPolicyRouter = t.router({
  postXAmzTargetElasticMapReduceGetManagedScalingPolicy: t.procedure
    .input(GetManagedScalingPolicyInputSchema)
    .output(GetManagedScalingPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
