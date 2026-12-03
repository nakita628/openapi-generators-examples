import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutManagedScalingPolicyInputSchema,
  PutManagedScalingPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReducePutManagedScalingPolicyRouter = t.router({
  postXAmzTargetElasticMapReducePutManagedScalingPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutManagedScalingPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(PutManagedScalingPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
