import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutRegistryPolicyRequestSchema, PutRegistryPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutRegistryPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutRegistryPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
