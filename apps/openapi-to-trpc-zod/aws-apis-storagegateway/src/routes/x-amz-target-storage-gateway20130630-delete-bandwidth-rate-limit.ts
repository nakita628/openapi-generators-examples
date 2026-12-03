import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteBandwidthRateLimitInputSchema,
  DeleteBandwidthRateLimitOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteBandwidthRateLimitRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteBandwidthRateLimit: t.procedure
    .input(DeleteBandwidthRateLimitInputSchema)
    .output(DeleteBandwidthRateLimitOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
