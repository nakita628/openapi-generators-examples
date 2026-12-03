import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateBandwidthRateLimitInputSchema,
  UpdateBandwidthRateLimitOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateBandwidthRateLimitRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimit: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateBandwidthRateLimitInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateBandwidthRateLimitOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
