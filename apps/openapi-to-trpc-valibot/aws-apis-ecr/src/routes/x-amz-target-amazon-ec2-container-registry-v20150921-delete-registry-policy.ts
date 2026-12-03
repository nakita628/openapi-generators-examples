import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRegistryPolicyRequestSchema,
  DeleteRegistryPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicy: t.procedure
    .input(DeleteRegistryPolicyRequestSchema)
    .output(DeleteRegistryPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
