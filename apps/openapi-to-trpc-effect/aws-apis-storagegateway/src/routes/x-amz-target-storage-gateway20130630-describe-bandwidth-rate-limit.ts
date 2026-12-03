import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeBandwidthRateLimitInputSchema,
  DescribeBandwidthRateLimitOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeBandwidthRateLimitRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimit: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeBandwidthRateLimitInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeBandwidthRateLimitOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
