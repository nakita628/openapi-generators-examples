import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutAutoScalingPolicyInputSchema, PutAutoScalingPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReducePutAutoScalingPolicyRouter = t.router({
  postXAmzTargetElasticMapReducePutAutoScalingPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutAutoScalingPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(PutAutoScalingPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
