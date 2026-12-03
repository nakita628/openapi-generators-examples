import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutLifecyclePolicyRequestSchema, PutLifecyclePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutLifecyclePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutLifecyclePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
