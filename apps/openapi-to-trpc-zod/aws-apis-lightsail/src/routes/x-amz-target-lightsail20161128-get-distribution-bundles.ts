import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDistributionBundlesRequestSchema,
  GetDistributionBundlesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDistributionBundlesRouter = t.router({
  postXAmzTargetLightsail20161128GetDistributionBundles: t.procedure
    .input(GetDistributionBundlesRequestSchema)
    .output(GetDistributionBundlesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
