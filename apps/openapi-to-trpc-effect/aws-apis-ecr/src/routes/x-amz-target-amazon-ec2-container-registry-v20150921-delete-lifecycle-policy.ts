import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteLifecyclePolicyRequestSchema,
  DeleteLifecyclePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLifecyclePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLifecyclePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
