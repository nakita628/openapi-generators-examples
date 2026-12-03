import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteScalingPolicyInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteScalingPolicyRouter = t.router({
  postXAmzTargetGameLiftDeleteScalingPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteScalingPolicyInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
