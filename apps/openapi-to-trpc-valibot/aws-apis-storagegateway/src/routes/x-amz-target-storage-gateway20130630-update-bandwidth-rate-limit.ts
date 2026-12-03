import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateBandwidthRateLimitInputSchema,
  UpdateBandwidthRateLimitOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateBandwidthRateLimitRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimit: t.procedure
    .input(UpdateBandwidthRateLimitInputSchema)
    .output(UpdateBandwidthRateLimitOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
