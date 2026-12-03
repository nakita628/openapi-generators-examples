import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutScalingPolicyInputSchema, PutScalingPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftPutScalingPolicyRouter = t.router({
  postXAmzTargetGameLiftPutScalingPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutScalingPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(PutScalingPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
