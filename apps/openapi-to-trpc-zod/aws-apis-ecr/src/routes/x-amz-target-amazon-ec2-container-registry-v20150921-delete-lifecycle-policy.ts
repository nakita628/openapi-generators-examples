import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteLifecyclePolicyRequestSchema,
  DeleteLifecyclePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicyRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicy: t.procedure
    .input(DeleteLifecyclePolicyRequestSchema)
    .output(DeleteLifecyclePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
