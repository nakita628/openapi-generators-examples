import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RemoveManagedScalingPolicyInputSchema,
  RemoveManagedScalingPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceRemoveManagedScalingPolicyRouter = t.router({
  postXAmzTargetElasticMapReduceRemoveManagedScalingPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveManagedScalingPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(RemoveManagedScalingPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
