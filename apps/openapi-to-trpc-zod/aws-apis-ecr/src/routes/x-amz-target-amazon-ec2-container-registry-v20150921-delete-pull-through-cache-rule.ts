import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeletePullThroughCacheRuleRequestSchema,
  DeletePullThroughCacheRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRuleRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRule: t.procedure
      .input(DeletePullThroughCacheRuleRequestSchema)
      .output(DeletePullThroughCacheRuleResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
