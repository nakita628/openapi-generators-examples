import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDistributionBundleRequestSchema,
  UpdateDistributionBundleResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateDistributionBundleRouter = t.router({
  postXAmzTargetLightsail20161128UpdateDistributionBundle: t.procedure
    .input(UpdateDistributionBundleRequestSchema)
    .output(UpdateDistributionBundleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
