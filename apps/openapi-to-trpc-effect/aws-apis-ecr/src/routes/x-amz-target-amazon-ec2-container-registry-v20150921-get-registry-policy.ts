import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRegistryPolicyRequestSchema, GetRegistryPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetRegistryPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRegistryPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
