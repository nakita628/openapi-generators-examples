import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetManagedScalingPolicyInputSchema,
  GetManagedScalingPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceGetManagedScalingPolicyRouter = t.router({
  postXAmzTargetElasticMapReduceGetManagedScalingPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetManagedScalingPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(GetManagedScalingPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
