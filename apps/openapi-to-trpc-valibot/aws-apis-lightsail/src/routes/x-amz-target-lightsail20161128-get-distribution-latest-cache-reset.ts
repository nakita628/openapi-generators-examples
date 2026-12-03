import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDistributionLatestCacheResetRequestSchema,
  GetDistributionLatestCacheResetResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDistributionLatestCacheResetRouter = t.router({
  postXAmzTargetLightsail20161128GetDistributionLatestCacheReset: t.procedure
    .input(GetDistributionLatestCacheResetRequestSchema)
    .output(GetDistributionLatestCacheResetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
