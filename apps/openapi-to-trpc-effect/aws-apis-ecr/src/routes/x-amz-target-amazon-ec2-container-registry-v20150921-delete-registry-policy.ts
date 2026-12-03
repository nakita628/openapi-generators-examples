import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRegistryPolicyRequestSchema,
  DeleteRegistryPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRegistryPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRegistryPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
