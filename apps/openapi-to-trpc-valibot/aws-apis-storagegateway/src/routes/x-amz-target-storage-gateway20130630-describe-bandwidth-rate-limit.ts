import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeBandwidthRateLimitInputSchema,
  DescribeBandwidthRateLimitOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeBandwidthRateLimitRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimit: t.procedure
    .input(DescribeBandwidthRateLimitInputSchema)
    .output(DescribeBandwidthRateLimitOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
