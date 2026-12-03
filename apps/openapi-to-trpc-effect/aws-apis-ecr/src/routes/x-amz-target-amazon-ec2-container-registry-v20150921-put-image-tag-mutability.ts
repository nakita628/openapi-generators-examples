import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutImageTagMutabilityRequestSchema,
  PutImageTagMutabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutabilityRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutability: t.procedure
    .input(Schema.toStandardSchemaV1(PutImageTagMutabilityRequestSchema))
    .output(Schema.toStandardSchemaV1(PutImageTagMutabilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
