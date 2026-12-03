import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RemoveAutoScalingPolicyInputSchema,
  RemoveAutoScalingPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceRemoveAutoScalingPolicyRouter = t.router({
  postXAmzTargetElasticMapReduceRemoveAutoScalingPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveAutoScalingPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(RemoveAutoScalingPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
