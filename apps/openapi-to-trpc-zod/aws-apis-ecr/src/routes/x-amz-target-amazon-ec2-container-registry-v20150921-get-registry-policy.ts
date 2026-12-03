import { initTRPC, TRPCError } from '@trpc/server'
import { GetRegistryPolicyRequestSchema, GetRegistryPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicy: t.procedure
    .input(GetRegistryPolicyRequestSchema)
    .output(GetRegistryPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
