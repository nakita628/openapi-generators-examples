import { initTRPC, TRPCError } from '@trpc/server'
import {
  ResetDistributionCacheRequestSchema,
  ResetDistributionCacheResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128ResetDistributionCacheRouter = t.router({
  postXAmzTargetLightsail20161128ResetDistributionCache: t.procedure
    .input(ResetDistributionCacheRequestSchema)
    .output(ResetDistributionCacheResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
