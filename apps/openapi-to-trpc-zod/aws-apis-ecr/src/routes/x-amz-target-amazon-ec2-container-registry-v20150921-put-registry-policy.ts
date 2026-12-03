import { initTRPC, TRPCError } from '@trpc/server'
import { PutRegistryPolicyRequestSchema, PutRegistryPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicy: t.procedure
    .input(PutRegistryPolicyRequestSchema)
    .output(PutRegistryPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
