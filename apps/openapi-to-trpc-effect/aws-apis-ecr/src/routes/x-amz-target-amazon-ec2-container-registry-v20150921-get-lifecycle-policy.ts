import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLifecyclePolicyRequestSchema, GetLifecyclePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetLifecyclePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLifecyclePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
