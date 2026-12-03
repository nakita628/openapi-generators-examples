import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteScalingPolicyInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteScalingPolicyRouter = t.router({
  postXAmzTargetGameLiftDeleteScalingPolicy: t.procedure
    .input(DeleteScalingPolicyInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
